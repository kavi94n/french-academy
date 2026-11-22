-- French Academy — formules, abonnements, premier mois gratuit, limites côté serveur
-- À appliquer APRÈS 20261124000000_delete_account.sql. Réexécutable sans erreur.
--
-- Décision commerciale : le premier mois est entièrement gratuit (essai « premium » d'un mois,
-- ouvert automatiquement à l'inscription). Ensuite, sans paiement, l'élève passe à la formule
-- gratuite. Aucune tâche planifiée n'est nécessaire : la formule effective est calculée à chaque
-- lecture à partir des dates (fin d'essai, fin de période payée).
--
-- Prix et limites ci-dessous = VALEURS PAR DÉFAUT À VALIDER par le responsable (table plans,
-- modifiable sans migration). stripe_price_id reste NULL tant que Stripe n'est pas configuré.
--
-- Écritures :
--   - plans : aucune pour les clients (administration via le tableau de bord Supabase) ;
--   - subscriptions : jamais par les clients ; par le déclencheur d'inscription, et par
--     service_role (fonction stripe-webhook, non déployée) ;
--   - tutor_usage : par consume_tutor_message(), qui applique la limite de la formule.
-- Rappel : les projets récents n'accordent rien par défaut ; tous les droits sont explicites.

-- =========================================================
-- Formules
-- =========================================================
create table if not exists public.plans (
  id                text primary key check (id ~ '^[a-z_]{1,30}$'),
  name_ta           text not null check (char_length(name_ta) <= 60),
  price_cents       integer not null default 0 check (price_cents between 0 and 100000),
  currency          text not null default 'eur' check (currency ~ '^[a-z]{3}$'),
  billing_interval  text check (billing_interval in ('month', 'year')),
  levels            text[] not null check (levels <@ array['A1', 'A2', 'B1', 'B2']::text[]),
  tutor_daily_limit integer not null check (tutor_daily_limit between 0 and 1000),
  stripe_price_id   text unique,
  is_active         boolean not null default true,
  sort_order        integer not null default 0
);

insert into public.plans (id, name_ta, price_cents, currency, billing_interval, levels, tutor_daily_limit, sort_order)
values
  ('free', 'இலவசம்', 0, 'eur', null, array['A1'], 3, 0),
  ('premium', 'பிரீமியம்', 499, 'eur', 'month', array['A1', 'A2', 'B1', 'B2'], 30, 1)
on conflict (id) do nothing;

alter table public.plans enable row level security;

drop policy if exists "plans_select_active" on public.plans;
create policy "plans_select_active" on public.plans
  for select to anon, authenticated using (is_active);

-- =========================================================
-- Abonnements (une ligne par élève)
-- =========================================================
create table if not exists public.subscriptions (
  user_id                uuid primary key references auth.users (id) on delete cascade,
  plan_id                text not null references public.plans (id),
  status                 text not null check (status in ('trialing', 'active', 'past_due', 'canceled', 'expired')),
  trial_ends_at          timestamptz,
  current_period_end     timestamptz,
  cancel_at_period_end   boolean not null default false,
  stripe_customer_id     text unique,
  stripe_subscription_id text unique,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

drop policy if exists "subscriptions_select_own" on public.subscriptions;
create policy "subscriptions_select_own" on public.subscriptions
  for select to authenticated using ((select auth.uid()) = user_id);

drop trigger if exists subscriptions_touch_updated_at on public.subscriptions;
create trigger subscriptions_touch_updated_at
  before update on public.subscriptions
  for each row execute function public.touch_updated_at();

-- Droits : lecture seule pour les clients ; service_role (webhook) lit et écrit les abonnements.
revoke all on public.plans, public.subscriptions from anon, authenticated, service_role;
grant select on public.plans to anon, authenticated, service_role;
grant select on public.subscriptions to authenticated;
grant select, insert, update on public.subscriptions to service_role;

-- =========================================================
-- Premier mois gratuit à l'inscription
-- =========================================================
create or replace function public.start_trial()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.subscriptions (user_id, plan_id, status, trial_ends_at)
  values (new.id, 'premium', 'trialing', now() + interval '1 month')
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke execute on function public.start_trial() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_trial on auth.users;
create trigger on_auth_user_created_trial
  after insert on auth.users
  for each row execute function public.start_trial();

-- Comptes déjà existants : un mois d'essai à partir de l'application de cette migration.
insert into public.subscriptions (user_id, plan_id, status, trial_ends_at)
select id, 'premium', 'trialing', now() + interval '1 month' from auth.users
on conflict (user_id) do nothing;

-- =========================================================
-- Formule effective
-- =========================================================
-- Interne (non exécutable par les clients) : formule dont l'élève bénéficie MAINTENANT.
--   essai en cours                      -> formule de l'essai
--   payé (active, ou past_due = délai de grâce) jusqu'à current_period_end -> formule payée
--   sinon (essai fini, annulé, expiré, aucune ligne)                       -> free
create or replace function public.effective_plan_id(p_user uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((
    select s.plan_id
    from public.subscriptions s
    join public.plans p on p.id = s.plan_id
    where s.user_id = p_user
      and (
        (s.status = 'trialing' and s.trial_ends_at > now())
        or (s.status in ('active', 'past_due') and coalesce(s.current_period_end, 'infinity'::timestamptz) > now())
      )
  ), 'free');
$$;

revoke execute on function public.effective_plan_id(uuid) from public, anon, authenticated;

-- Droits de l'élève connecté (lecture pour l'interface).
create or replace function public.my_entitlements()
returns table (
  plan_id text,
  plan_name_ta text,
  status text,
  is_trial boolean,
  trial_ends_at timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean,
  levels text[],
  tutor_daily_limit integer,
  tutor_used_today integer
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_plan text;
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  v_plan := public.effective_plan_id(v_user);
  return query
    select p.id, p.name_ta,
           coalesce(s.status, 'expired'),
           coalesce(s.status = 'trialing' and s.trial_ends_at > now(), false),
           s.trial_ends_at, s.current_period_end, coalesce(s.cancel_at_period_end, false),
           p.levels, p.tutor_daily_limit,
           coalesce((select u.count from public.tutor_usage u where u.user_id = v_user and u.day = current_date), 0)
    from public.plans p
    left join public.subscriptions s on s.user_id = v_user
    where p.id = v_plan;
end;
$$;

revoke execute on function public.my_entitlements() from public, anon;
grant execute on function public.my_entitlements() to authenticated;

-- =========================================================
-- Limite du tuteur, appliquée côté serveur (atomique)
-- =========================================================
-- Consomme un message si la limite du jour n'est pas atteinte.
-- Renvoie allowed = false (sans rien compter) quand la limite est atteinte.
create or replace function public.consume_tutor_message()
returns table (allowed boolean, used integer, daily_limit integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_limit integer;
  v_count integer;
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  select p.tutor_daily_limit into v_limit from public.plans p where p.id = public.effective_plan_id(v_user);
  v_limit := coalesce(v_limit, 0);

  if v_limit > 0 then
    insert into public.tutor_usage as u (user_id, day, count)
    values (v_user, current_date, 1)
    on conflict (user_id, day) do update set count = u.count + 1
      where u.count < v_limit
    returning u.count into v_count;
  end if;

  if v_count is null then
    select coalesce((select u.count from public.tutor_usage u where u.user_id = v_user and u.day = current_date), 0)
      into v_count;
    return query select false, v_count, v_limit;
  else
    return query select true, v_count, v_limit;
  end if;
end;
$$;

revoke execute on function public.consume_tutor_message() from public, anon;
grant execute on function public.consume_tutor_message() to authenticated;

-- =========================================================
-- Suppression du compte : pas avec un abonnement payant encore actif
-- =========================================================
-- Sinon Stripe continuerait de facturer un compte effacé. L'élève résilie d'abord (portail de
-- paiement) ; l'interface affiche ce message (errcode P0001, message 'active_paid_subscription').
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if exists (
    select 1 from public.subscriptions s
    where s.user_id = v_user
      and s.stripe_subscription_id is not null
      and s.status in ('active', 'past_due')
      and not s.cancel_at_period_end
  ) then
    raise exception 'active_paid_subscription' using errcode = 'P0001';
  end if;
  delete from auth.users where id = v_user;
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
