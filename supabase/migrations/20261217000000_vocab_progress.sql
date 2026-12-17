-- French Academy — banque de vocabulaire A1–B2 : révision espacée des mots et historique des séances.
-- À appliquer APRÈS 20261216000000_phrase_series.sql. Réexécutable sans erreur.
--
-- vocab_progress : un mot étudié par l'élève = une ligne (boîtes de Leitner, comme review_items) :
--   - lecture de ses propres lignes (RLS), écriture UNIQUEMENT par record_vocab_result() ;
--   - bonne réponse : boîte suivante (1 = 1 jour, 2 = 3 jours, 3 = 7, 4 = 14, 5 = 30) ;
--   - mauvaise réponse : boîte 0, le mot revient dans 10 minutes (« mot oublié ») ;
--   - « maîtrisé » = boîte 4 ou 5 (calculé par la page) ; au plus 6 000 mots par élève.
-- Historique : chaque séance d'exercices est une ligne de assessment_results, type « vocab_session »
-- (ref voc-a1-famille, voc-a1-revision…), réussite à 70 %.

create table if not exists public.vocab_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  word_key text not null,
  level text not null,
  box smallint not null default 0,
  due_at timestamptz not null default now(),
  correct integer not null default 0,
  wrong integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, word_key),
  constraint vocab_progress_key check (word_key ~ '^(a1|a2|b1|b2):[a-z0-9-]{1,60}$'),
  constraint vocab_progress_level check (level in ('A1', 'A2', 'B1', 'B2')),
  constraint vocab_progress_counts check (box between 0 and 5 and correct >= 0 and wrong >= 0)
);

create index if not exists vocab_progress_due_idx on public.vocab_progress (user_id, level, due_at);

alter table public.vocab_progress enable row level security;

drop policy if exists "vocab_progress_select_own" on public.vocab_progress;
create policy "vocab_progress_select_own" on public.vocab_progress
  for select to authenticated
  using ((select auth.uid()) = user_id);

revoke all on table public.vocab_progress from public, anon, authenticated;
grant select on table public.vocab_progress to authenticated;

-- Une réponse à un exercice de vocabulaire → nouvelle boîte et prochaine révision (décidées ici).
create or replace function public.record_vocab_result(p_key text, p_correct boolean)
returns table (box smallint, due_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_user uuid := auth.uid();
  v_level text;
  v_count integer;
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_key is null or p_correct is null or p_key !~ '^(a1|a2|b1|b2):[a-z0-9-]{1,60}$' then
    raise exception 'invalid vocab result' using errcode = '22023';
  end if;
  v_level := upper(split_part(p_key, ':', 1));

  perform pg_advisory_xact_lock(hashtext('vocab_progress:' || v_user::text));
  if not exists (select 1 from public.vocab_progress v where v.user_id = v_user and v.word_key = p_key) then
    select count(*) into v_count from public.vocab_progress v where v.user_id = v_user;
    if v_count >= 6000 then
      raise exception 'vocab_limit' using errcode = 'P0001';
    end if;
    insert into public.vocab_progress (user_id, word_key, level, box, due_at, correct, wrong)
    values (v_user, p_key, v_level, 0, now(), 0, 0);
  end if;

  return query
  update public.vocab_progress v
     set box = case when p_correct then least(v.box + 1, 5)::smallint else 0::smallint end,
         due_at = case
           when not p_correct then now() + interval '10 minutes'
           else now() + (array[interval '1 day', interval '3 days', interval '7 days', interval '14 days', interval '30 days'])[least(v.box + 1, 5)]
         end,
         correct = v.correct + case when p_correct then 1 else 0 end,
         wrong = v.wrong + case when p_correct then 0 else 1 end,
         updated_at = now()
   where v.user_id = v_user and v.word_key = p_key
  returning v.box, v.due_at;
end;
$$;

revoke execute on function public.record_vocab_result(text, boolean) from public, anon;
grant execute on function public.record_vocab_result(text, boolean) to authenticated;

alter table public.assessment_results drop constraint if exists assessment_results_kind;
alter table public.assessment_results add constraint assessment_results_kind
  check (kind in ('stage', 'level_exam', 'skill_unit', 'placement', 'phrase_series', 'vocab_session'));

-- Même fonction qu'avant (20261216000000_phrase_series.sql), avec le type « vocab_session ».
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
     or p_kind not in ('stage', 'level_exam', 'skill_unit', 'placement', 'phrase_series', 'vocab_session')
     or p_level not in ('A1', 'A2', 'B1', 'B2')
     or p_ref !~ '^[A-Za-z0-9._-]{1,40}$'
     or p_total not between 1 and 200
     or p_score not between 0 and p_total
     or (p_duration_seconds is not null and p_duration_seconds not between 0 and 36000)
     or (p_kind = 'level_exam' and p_skill_scores is null)
     or (p_kind = 'phrase_series' and (p_ref !~ '^phr-(a1|a2|b1|b2)-[0-9]{2}$' or p_total > 20))
     or (p_kind = 'vocab_session' and (p_ref !~ '^voc-(a1|a2|b1|b2)-[a-z0-9-]{1,30}$' or p_total > 50)) then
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
  elsif p_kind = 'vocab_session' then
    v_passed := p_score * 100 >= 70 * p_total;
    if p_skill_scores is not null then
      raise exception 'invalid assessment result' using errcode = '22023';
    end if;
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
