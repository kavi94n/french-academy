-- French Academy — atelier d'expression écrite : textes de l'élève et corrections du professeur IA.
-- À appliquer APRÈS 20261217000000_vocab_progress.sql. Réexécutable sans erreur.
--
-- Principe (comme assessment_results) :
--   - l'élève LIT ses propres textes (RLS) et n'écrit jamais directement dans la table ;
--   - save_writing_submission() (SECURITY DEFINER) prend l'élève dans la session, vérifie les bornes,
--     limite à 30 textes par jour et 1 000 textes en tout ;
--   - le texte et sa correction (JSON renvoyé par la fonction ai-tutor, mode « write ») sont gardés
--     pour que l'élève compare ses anciens et nouveaux textes ; tout disparaît avec le compte.
-- Limite connue : la correction est transmise par le navigateur ; un élève peut fausser la sienne,
-- ce qui ne concerne que lui (aucun diplôme n'est délivré).

create table if not exists public.writing_submissions (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  level text not null,
  unit_ref text not null,
  body text not null,
  correction jsonb,
  score integer,
  created_at timestamptz not null default now(),
  constraint writing_submissions_level check (level in ('A1', 'A2', 'B1', 'B2')),
  constraint writing_submissions_ref check (unit_ref ~ '^ee-(a1|a2|b1|b2)-[0-9]{1,3}$'),
  constraint writing_submissions_body check (char_length(body) between 1 and 2500),
  constraint writing_submissions_correction check (
    correction is null or (jsonb_typeof(correction) = 'object' and octet_length(correction::text) <= 30000)
  ),
  constraint writing_submissions_score check (score is null or score between 0 and 25)
);

create index if not exists writing_submissions_user_idx
  on public.writing_submissions (user_id, unit_ref, created_at desc);

alter table public.writing_submissions enable row level security;

drop policy if exists "writing_submissions_select_own" on public.writing_submissions;
create policy "writing_submissions_select_own" on public.writing_submissions
  for select to authenticated
  using ((select auth.uid()) = user_id);

revoke all on table public.writing_submissions from public, anon, authenticated;
grant select on table public.writing_submissions to authenticated;

create or replace function public.save_writing_submission(
  p_level text,
  p_ref text,
  p_body text,
  p_correction jsonb default null,
  p_score integer default null
)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_recent integer;
  v_total integer;
  v_id bigint;
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_level is null or p_ref is null or p_body is null
     or p_level not in ('A1', 'A2', 'B1', 'B2')
     or p_ref !~ '^ee-(a1|a2|b1|b2)-[0-9]{1,3}$'
     or lower(p_level) <> split_part(p_ref, '-', 2)
     or char_length(btrim(p_body)) not between 1 and 2500
     or (p_correction is not null and (jsonb_typeof(p_correction) <> 'object' or octet_length(p_correction::text) > 30000))
     or (p_score is not null and p_score not between 0 and 25) then
    raise exception 'invalid writing submission' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtext('writing_submissions:' || v_user::text));
  select count(*) filter (where w.created_at > now() - interval '1 day'), count(*)
    into v_recent, v_total
    from public.writing_submissions w
   where w.user_id = v_user;
  if v_recent >= 30 or v_total >= 1000 then
    raise exception 'writing_limit' using errcode = 'P0001';
  end if;

  insert into public.writing_submissions (user_id, level, unit_ref, body, correction, score)
  values (v_user, p_level, p_ref, btrim(p_body), p_correction, p_score)
  returning id into v_id;
  return v_id;
end;
$$;

revoke execute on function public.save_writing_submission(text, text, text, jsonb, integer) from public, anon;
grant execute on function public.save_writing_submission(text, text, text, jsonb, integer) to authenticated;
