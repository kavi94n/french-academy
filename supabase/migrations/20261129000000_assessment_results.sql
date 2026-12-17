-- French Academy — résultats des évaluations (tests d'étape, examens blancs, unités de compétence, positionnement).
-- À appliquer APRÈS 20261128000000_launch_offer.sql. Réexécutable sans erreur.
--
-- Principe (comme lesson_progress / save_lesson_result) :
--   - les élèves LISENT leurs propres résultats (RLS) et n'écrivent JAMAIS directement ;
--   - l'écriture passe par save_assessment_result(), SECURITY DEFINER, qui prend l'élève dans la
--     session (auth.uid()), vérifie les bornes, calcule « réussi » avec les seuils du serveur et
--     limite le nombre de tentatives par jour ;
--   - toutes les tentatives sont gardées (historique) ; elles disparaissent avec le compte (cascade).
--
-- Seuils (identiques à src/data/stage-tests.js) :
--   stage, skill_unit : réussi si score >= 70 % du total ;
--   level_exam        : réussi si score >= 50 % du total ET chaque épreuve de skill_scores >= 20 %
--                       (5/25, inspiré du DELF) ; skill_scores obligatoire ;
--   placement         : pas de réussite (passed = null), le résultat sert à proposer un niveau.
--
-- Limite connue : le score est calculé par le navigateur ; un élève peut fausser le sien, ce qui ne
-- concerne que lui (aucun diplôme n'est délivré).

create table if not exists public.assessment_results (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind text not null,
  level text not null,
  ref text not null,
  score integer not null,
  total integer not null,
  skill_scores jsonb,
  passed boolean,
  duration_seconds integer,
  created_at timestamptz not null default now(),
  constraint assessment_results_kind check (kind in ('stage', 'level_exam', 'skill_unit', 'placement')),
  constraint assessment_results_level check (level in ('A1', 'A2', 'B1', 'B2')),
  constraint assessment_results_ref check (ref ~ '^[A-Za-z0-9._-]{1,40}$'),
  constraint assessment_results_bounds check (
    total between 1 and 200
    and score between 0 and total
    and (duration_seconds is null or duration_seconds between 0 and 36000)
  ),
  constraint assessment_results_skills check (skill_scores is null or jsonb_typeof(skill_scores) = 'object')
);

create index if not exists assessment_results_user_idx
  on public.assessment_results (user_id, level, kind, created_at desc);

alter table public.assessment_results enable row level security;

drop policy if exists "assessment_results_select_own" on public.assessment_results;
create policy "assessment_results_select_own" on public.assessment_results
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- Droits explicites (les projets Supabase récents n'accordent rien par défaut) : lecture seule.
revoke all on table public.assessment_results from public, anon, authenticated;
grant select on table public.assessment_results to authenticated;

-- Vérifie skill_scores : objet { "langue"|"co"|"ce"|"pe"|"po": { "score": n, "total": n } }, 1 à 5 entrées.
-- Renvoie true si toutes les épreuves atteignent p_min_percent (et false si une seule échoue).
create or replace function public.assessment_skills_ok(p_skills jsonb, p_min_percent integer)
returns boolean
language plpgsql
immutable
security definer
set search_path = ''
as $$
declare
  v_key text;
  v_value jsonb;
  v_score integer;
  v_total integer;
  v_ok boolean := true;
  v_count integer := 0;
begin
  if p_skills is null or jsonb_typeof(p_skills) <> 'object' then
    raise exception 'invalid skill scores' using errcode = '22023';
  end if;
  for v_key, v_value in select key, value from jsonb_each(p_skills) loop
    v_count := v_count + 1;
    if v_key not in ('langue', 'co', 'ce', 'pe', 'po')
       or jsonb_typeof(v_value) <> 'object'
       or jsonb_typeof(v_value -> 'score') <> 'number'
       or jsonb_typeof(v_value -> 'total') <> 'number' then
      raise exception 'invalid skill scores' using errcode = '22023';
    end if;
    v_score := (v_value ->> 'score')::integer;
    v_total := (v_value ->> 'total')::integer;
    if v_total not between 1 and 100 or v_score not between 0 and v_total then
      raise exception 'invalid skill scores' using errcode = '22023';
    end if;
    if v_score * 100 < p_min_percent * v_total then
      v_ok := false;
    end if;
  end loop;
  if v_count = 0 or v_count > 5 then
    raise exception 'invalid skill scores' using errcode = '22023';
  end if;
  return v_ok;
exception when invalid_text_representation or numeric_value_out_of_range then
  raise exception 'invalid skill scores' using errcode = '22023';
end;
$$;

revoke execute on function public.assessment_skills_ok(jsonb, integer) from public, anon, authenticated;

-- Enregistre une tentative pour l'élève connecté ; renvoie son identifiant et « réussi ».
create or replace function public.save_assessment_result(
  p_kind text,
  p_level text,
  p_ref text,
  p_score integer,
  p_total integer,
  p_skill_scores jsonb default null,
  p_duration_seconds integer default null
)
returns table (id bigint, passed boolean)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_user uuid := auth.uid();
  v_passed boolean;
  v_recent integer;
  v_id bigint;
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_kind is null or p_level is null or p_ref is null or p_score is null or p_total is null
     or p_kind not in ('stage', 'level_exam', 'skill_unit', 'placement')
     or p_level not in ('A1', 'A2', 'B1', 'B2')
     or p_ref !~ '^[A-Za-z0-9._-]{1,40}$'
     or p_total not between 1 and 200
     or p_score not between 0 and p_total
     or (p_duration_seconds is not null and p_duration_seconds not between 0 and 36000)
     or (p_kind = 'level_exam' and p_skill_scores is null) then
    raise exception 'invalid assessment result' using errcode = '22023';
  end if;

  -- Une seule écriture à la fois par élève : le comptage des tentatives reste exact.
  perform pg_advisory_xact_lock(hashtext('assessment_results:' || v_user::text));
  select count(*) into v_recent
    from public.assessment_results r
   where r.user_id = v_user and r.created_at > now() - interval '1 day';
  if v_recent >= 100 then
    raise exception 'assessment_attempt_limit' using errcode = 'P0001';
  end if;

  if p_kind = 'placement' then
    v_passed := null;
    if p_skill_scores is not null then perform public.assessment_skills_ok(p_skill_scores, 0); end if;
  elsif p_kind = 'level_exam' then
    v_passed := p_score * 100 >= 50 * p_total and public.assessment_skills_ok(p_skill_scores, 20);
  else
    v_passed := p_score * 100 >= 70 * p_total;
    if p_skill_scores is not null then perform public.assessment_skills_ok(p_skill_scores, 0); end if;
  end if;

  insert into public.assessment_results (user_id, kind, level, ref, score, total, skill_scores, passed, duration_seconds)
  values (v_user, p_kind, p_level, p_ref, p_score, p_total, p_skill_scores, v_passed, p_duration_seconds)
  returning assessment_results.id into v_id;

  return query select v_id, v_passed;
end;
$$;

revoke execute on function public.save_assessment_result(text, text, text, integer, integer, jsonb, integer) from public, anon;
grant execute on function public.save_assessment_result(text, text, text, integer, integer, jsonb, integer) to authenticated;
