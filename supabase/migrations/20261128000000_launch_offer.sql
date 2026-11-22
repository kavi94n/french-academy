-- French Academy — période de lancement gratuite (tout est ouvert entre deux dates configurables).
-- À appliquer APRÈS 20261127000000_beta_invites.sql. Réexécutable sans erreur.
--
-- NON DÉMARRÉE par défaut : les deux dates valent null. Démarrage (décision du responsable,
-- éditeur SQL du projet) :
--   update public.app_settings set value = to_jsonb('2027-01-01T00:00:00+01:00'::text) where key = 'launch_free_start';
--   update public.app_settings set value = to_jsonb('2027-02-01T00:00:00+01:00'::text) where key = 'launch_free_end';
-- Pendant la période, effective_plan_id() renvoie « premium » pour tout élève connecté (A1–B2 et
-- toutes les catégories) ; après, les règles d'abonnement habituelles s'appliquent d'elles-mêmes.
-- Les dates sont dans app_settings : aucun client ne peut les lire ni les modifier directement.
-- launch_offer() expose seulement l'état (actif, début, fin) pour l'affichage.

insert into public.app_settings (key, value) values
  ('launch_free_start', 'null'::jsonb),
  ('launch_free_end', 'null'::jsonb)
on conflict (key) do nothing;

-- Date d'un réglage, ou null si absente ou invalide (une saisie erronée ne bloque rien : l'offre reste inactive).
create or replace function public.setting_timestamp(p_key text)
returns timestamptz
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_text text;
begin
  select s.value #>> '{}' into v_text from public.app_settings s where s.key = p_key;
  if v_text is null or v_text = '' then
    return null;
  end if;
  return v_text::timestamptz;
exception when others then
  return null;
end;
$$;

revoke execute on function public.setting_timestamp(text) from public, anon, authenticated;

create or replace function public.launch_offer_active()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    public.setting_timestamp('launch_free_start') is not null
    and public.setting_timestamp('launch_free_end') > public.setting_timestamp('launch_free_start')
    and now() >= public.setting_timestamp('launch_free_start')
    and now() < public.setting_timestamp('launch_free_end'),
    false);
$$;

revoke execute on function public.launch_offer_active() from public, anon, authenticated;

-- État public de l'offre (pour l'interface, visiteurs compris).
create or replace function public.launch_offer()
returns table (active boolean, starts_at timestamptz, ends_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select public.launch_offer_active(), public.setting_timestamp('launch_free_start'), public.setting_timestamp('launch_free_end');
$$;

revoke execute on function public.launch_offer() from public;
grant execute on function public.launch_offer() to anon, authenticated;

-- Formule effective : la période de lancement passe avant l'abonnement (même signature).
create or replace function public.effective_plan_id(p_user uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case when public.launch_offer_active() then 'premium' else coalesce((
    select s.plan_id
    from public.subscriptions s
    join public.plans p on p.id = s.plan_id
    where s.user_id = p_user
      and (
        (s.status = 'trialing' and s.trial_ends_at > now())
        or (s.status in ('active', 'past_due') and coalesce(s.current_period_end, 'infinity'::timestamptz) > now())
      )
  ), 'free') end;
$$;

revoke execute on function public.effective_plan_id(uuid) from public, anon, authenticated;
