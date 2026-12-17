-- French Academy — carnet d'erreurs et révision au bon moment (répétition espacée, boîtes de Leitner).
-- À appliquer APRÈS 20261129000000_assessment_results.sql. Réexécutable sans erreur.
--
-- Principe (comme lesson_progress et assessment_results) :
--   - l'élève LIT ses propres éléments (RLS) et n'écrit JAMAIS directement dans la table ;
--   - trois fonctions SECURITY DEFINER, qui prennent l'élève dans la session (auth.uid()) :
--       record_review_mistake  : une erreur dans un exercice → l'élément revient à réviser tout de suite ;
--       record_review_result   : une réponse pendant la révision → boîte suivante, ou retour à la boîte 0 ;
--       remove_review_item     : l'élève retire un élément de son carnet ;
--   - les intervalles sont décidés par le serveur : boîte 1 = 1 jour, 2 = 3 jours, 3 = 7 jours,
--     4 = 14 jours, 5 = 30 jours ; une erreur en révision → boîte 0, de nouveau dans 10 minutes ;
--   - au plus 3 000 éléments par élève ; tout disparaît avec le compte (cascade sur auth.users).
--
-- Contenu : la bonne réponse en français, son sens en tamoul et la dernière réponse fausse de
-- l'élève (300 caractères au plus chacun). Aucune autre donnée personnelle.

create table if not exists public.review_items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  item_key text not null,
  kind text not null,
  level text not null,
  source text not null,
  fr text not null,
  ta text,
  last_wrong text,
  box smallint not null default 0,
  due_at timestamptz not null default now(),
  mistakes integer not null default 1,
  successes integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_key),
  constraint review_items_key check (item_key ~ '^[A-Za-z0-9:._-]{1,80}$'),
  constraint review_items_kind check (kind in ('word', 'sentence')),
  constraint review_items_level check (level in ('A1', 'A2', 'B1', 'B2')),
  constraint review_items_source check (source ~ '^[A-Za-z0-9._-]{1,40}$'),
  constraint review_items_texts check (
    char_length(fr) between 1 and 300
    and (ta is null or char_length(ta) <= 300)
    and (last_wrong is null or char_length(last_wrong) <= 300)
  ),
  constraint review_items_counts check (box between 0 and 5 and mistakes >= 0 and successes >= 0)
);

create index if not exists review_items_due_idx on public.review_items (user_id, due_at);

alter table public.review_items enable row level security;

drop policy if exists "review_items_select_own" on public.review_items;
create policy "review_items_select_own" on public.review_items
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- Droits explicites : lecture seule pour l'élève connecté, rien pour les visiteurs.
revoke all on table public.review_items from public, anon, authenticated;
grant select on table public.review_items to authenticated;

-- Une erreur dans un exercice : crée l'élément, ou le remet en boîte 0 à réviser tout de suite.
create or replace function public.record_review_mistake(
  p_key text, p_kind text, p_level text, p_source text, p_fr text, p_ta text default null, p_wrong text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_count integer;
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_key is null or p_kind is null or p_level is null or p_source is null or p_fr is null
     or p_key !~ '^[A-Za-z0-9:._-]{1,80}$'
     or p_kind not in ('word', 'sentence')
     or p_level not in ('A1', 'A2', 'B1', 'B2')
     or p_source !~ '^[A-Za-z0-9._-]{1,40}$'
     or char_length(btrim(p_fr)) not between 1 and 300
     or (p_ta is not null and char_length(p_ta) > 300)
     or (p_wrong is not null and char_length(p_wrong) > 300) then
    raise exception 'invalid review item' using errcode = '22023';
  end if;

  -- Une écriture à la fois par élève : le plafond de 3 000 éléments reste exact.
  perform pg_advisory_xact_lock(hashtext('review_items:' || v_user::text));
  if not exists (select 1 from public.review_items r where r.user_id = v_user and r.item_key = p_key) then
    select count(*) into v_count from public.review_items r where r.user_id = v_user;
    if v_count >= 3000 then
      raise exception 'review_item_limit' using errcode = 'P0001';
    end if;
  end if;

  insert into public.review_items as r (user_id, item_key, kind, level, source, fr, ta, last_wrong)
  values (v_user, p_key, p_kind, p_level, p_source, btrim(p_fr), nullif(btrim(p_ta), ''), nullif(btrim(p_wrong), ''))
  on conflict (user_id, item_key) do update
    set box = 0,
        due_at = now(),
        mistakes = r.mistakes + 1,
        fr = excluded.fr,
        ta = coalesce(excluded.ta, r.ta),
        last_wrong = coalesce(excluded.last_wrong, r.last_wrong),
        updated_at = now();
end;
$$;

-- Une réponse pendant la révision : juste → boîte suivante et prochaine date ; fausse → boîte 0, dans 10 minutes.
create or replace function public.record_review_result(p_key text, p_correct boolean)
returns table (box smallint, due_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_key is null or p_correct is null or p_key !~ '^[A-Za-z0-9:._-]{1,80}$' then
    raise exception 'invalid review result' using errcode = '22023';
  end if;

  return query
  update public.review_items r
     set box = case when p_correct then least(r.box + 1, 5)::smallint else 0::smallint end,
         due_at = case
           when not p_correct then now() + interval '10 minutes'
           else now() + (array[interval '1 day', interval '3 days', interval '7 days', interval '14 days', interval '30 days'])[least(r.box + 1, 5)]
         end,
         successes = r.successes + case when p_correct then 1 else 0 end,
         mistakes = r.mistakes + case when p_correct then 0 else 1 end,
         updated_at = now()
   where r.user_id = v_user and r.item_key = p_key
  returning r.box, r.due_at;

  if not found then
    raise exception 'review_item_not_found' using errcode = 'P0001';
  end if;
end;
$$;

-- L'élève retire un élément de son carnet (« j'ai compris »).
create or replace function public.remove_review_item(p_key text)
returns boolean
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
  if p_key is null or p_key !~ '^[A-Za-z0-9:._-]{1,80}$' then
    raise exception 'invalid review item' using errcode = '22023';
  end if;
  delete from public.review_items r where r.user_id = v_user and r.item_key = p_key;
  return found;
end;
$$;

revoke execute on function public.record_review_mistake(text, text, text, text, text, text, text) from public, anon;
revoke execute on function public.record_review_result(text, boolean) from public, anon;
revoke execute on function public.remove_review_item(text) from public, anon;
grant execute on function public.record_review_mistake(text, text, text, text, text, text, text) to authenticated;
grant execute on function public.record_review_result(text, boolean) to authenticated;
grant execute on function public.remove_review_item(text) to authenticated;
