-- French Academy — séries « construire des phrases » (10 séries de 10 questions par niveau, A1 à B2).
-- À appliquer APRÈS 20261203000000_minutes_ia.sql. Réexécutable sans erreur.
--
-- Réutilise la table assessment_results (même sécurité : lecture de ses propres lignes, écriture
-- uniquement par save_assessment_result(), 100 tentatives par jour au plus). Ajoute :
--   - un type de résultat « phrase_series » (ref : phr-a1-01 … phr-b2-10) ;
--   - pour ce type, skill_scores = réussite par point de grammaire, par exemple
--     { "article": { "score": 2, "total": 3 }, "preposition": { "score": 1, "total": 2 } },
--     clés limitées à la liste ci-dessous, 1 à 10 entrées, total 1 à 20 chacune ;
--   - réussite d'une série : 70 % (comme une unité de compétence).

alter table public.assessment_results drop constraint if exists assessment_results_kind;
alter table public.assessment_results add constraint assessment_results_kind
  check (kind in ('stage', 'level_exam', 'skill_unit', 'placement', 'phrase_series'));

-- Points de grammaire suivis (identiques à src/data/phrase-catalog.js, FOCUS).
create or replace function public.phrase_skills_ok(p_skills jsonb)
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
  v_count integer := 0;
begin
  if p_skills is null or jsonb_typeof(p_skills) <> 'object' then
    raise exception 'invalid skill scores' using errcode = '22023';
  end if;
  for v_key, v_value in select key, value from jsonb_each(p_skills) loop
    v_count := v_count + 1;
    if v_key not in ('article', 'preposition', 'connecteur', 'pronom', 'accord', 'conjugaison', 'temps',
                     'ordre', 'negation', 'question', 'adverbe', 'relatif', 'subordonnee', 'hypothese',
                     'subjonctif', 'passif', 'discours')
       or jsonb_typeof(v_value) <> 'object'
       or jsonb_typeof(v_value -> 'score') <> 'number'
       or jsonb_typeof(v_value -> 'total') <> 'number' then
      raise exception 'invalid skill scores' using errcode = '22023';
    end if;
    v_score := (v_value ->> 'score')::integer;
    v_total := (v_value ->> 'total')::integer;
    if v_total not between 1 and 20 or v_score not between 0 and v_total then
      raise exception 'invalid skill scores' using errcode = '22023';
    end if;
  end loop;
  if v_count = 0 or v_count > 10 then
    raise exception 'invalid skill scores' using errcode = '22023';
  end if;
  return true;
exception when invalid_text_representation or numeric_value_out_of_range then
  raise exception 'invalid skill scores' using errcode = '22023';
end;
$$;

revoke execute on function public.phrase_skills_ok(jsonb) from public, anon, authenticated;

-- Même fonction qu'avant (20261129000000_assessment_results.sql), avec le type « phrase_series ».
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
     or p_kind not in ('stage', 'level_exam', 'skill_unit', 'placement', 'phrase_series')
     or p_level not in ('A1', 'A2', 'B1', 'B2')
     or p_ref !~ '^[A-Za-z0-9._-]{1,40}$'
     or p_total not between 1 and 200
     or p_score not between 0 and p_total
     or (p_duration_seconds is not null and p_duration_seconds not between 0 and 36000)
     or (p_kind = 'level_exam' and p_skill_scores is null)
     or (p_kind = 'phrase_series' and (p_ref !~ '^phr-(a1|a2|b1|b2)-[0-9]{2}$' or p_total > 20)) then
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
  elsif p_kind = 'phrase_series' then
    v_passed := p_score * 100 >= 70 * p_total;
    if p_skill_scores is not null then perform public.phrase_skills_ok(p_skill_scores); end if;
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
