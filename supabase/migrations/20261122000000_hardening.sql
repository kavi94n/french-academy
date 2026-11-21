-- French Academy — durcissement de la sécurité (audit de 20261119000000_init.sql)
-- PRÉPARÉE, NON APPLIQUÉE. À appliquer APRÈS 20261119000000_init.sql.
-- Réexécutable sans erreur (create or replace, drop … if exists).
-- À déployer EN MÊME TEMPS que la nouvelle version de src/lib/progress.js (appel RPC) :
-- sans elle, l'enregistrement des résultats de quiz échoue (écriture directe désormais refusée).
--
-- Corrige :
--   E1  lesson_progress écrite directement par l'élève (fausse progression, volume illimité)
--   M3  meilleur score écrasable (lecture puis écriture non atomiques)
--   M1  inscription bloquée par une métadonnée invalide (genre, date de naissance)
--   M2  toutes les colonnes de profiles modifiables, longueurs et dates non contrôlées
--   F1  touch_updated_at sans search_path fixé
--   F2  fonctions de déclencheur exécutables par les clients
--   F3  règles RLS sans « to authenticated » ni « (select auth.uid()) »
--   F4  droits de table superflus (seconde barrière si la RLS était désactivée)
--
-- Rappel : sur Supabase, les nouvelles fonctions et tables du schéma public reçoivent par défaut
-- des droits pour anon et authenticated ; « revoke … from public » ne suffit donc pas.

-- =========================================================
-- E1 + M3. Progression : écriture uniquement par save_lesson_result()
-- =========================================================
drop policy if exists "progress_insert_own" on public.lesson_progress;
drop policy if exists "progress_update_own" on public.lesson_progress;
drop policy if exists "progress_delete_own" on public.lesson_progress;

-- Bornes larges : identifiants de leçon actuels 1 à 56, quiz de quelques questions.
alter table public.lesson_progress drop constraint if exists lesson_progress_bounds;
alter table public.lesson_progress
  add constraint lesson_progress_bounds check (lesson_id <= 500 and total <= 100) not valid;
alter table public.lesson_progress validate constraint lesson_progress_bounds;

-- Enregistre un résultat de quiz pour l'élève connecté.
-- Renvoie true si le résultat a été enregistré (première fois ou meilleur score), false si un
-- score supérieur ou égal existait déjà : il n'est alors jamais écrasé. Opération atomique.
create or replace function public.save_lesson_result(
  p_level text,
  p_lesson_id integer,
  p_score integer,
  p_total integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_rows integer;
begin
  if auth.uid() is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_level is null or p_lesson_id is null or p_score is null or p_total is null
     or p_level not in ('A1', 'A2', 'B1', 'B2')
     or p_lesson_id not between 1 and 500
     or p_total not between 1 and 100
     or p_score not between 0 and p_total then
    raise exception 'invalid lesson result' using errcode = '22023';
  end if;

  insert into public.lesson_progress (user_id, level, lesson_id, score, total, completed_at)
  values (auth.uid(), p_level, p_lesson_id, p_score, p_total, now())
  on conflict (user_id, level, lesson_id) do update
    set score = excluded.score,
        total = excluded.total,
        completed_at = excluded.completed_at
    where excluded.score > public.lesson_progress.score;

  get diagnostics v_rows = row_count;
  return v_rows > 0;
end;
$$;

revoke execute on function public.save_lesson_result(text, integer, integer, integer) from public, anon;
grant execute on function public.save_lesson_result(text, integer, integer, integer) to authenticated;

-- =========================================================
-- M1 (+ M4 pour les inscriptions futures). Inscription robuste
-- =========================================================
-- Une valeur invalide devient NULL (ou est tronquée) au lieu de faire échouer la création du compte.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_gender text := nullif(btrim(new.raw_user_meta_data ->> 'gender'), '');
  v_birth_text text := btrim(new.raw_user_meta_data ->> 'date_of_birth');
  v_birth date;
begin
  if v_gender is not null and v_gender not in ('male', 'female', 'other', 'prefer_not_to_say') then
    v_gender := null;
  end if;

  if v_birth_text ~ '^\d{4}-\d{2}-\d{2}$' then
    begin
      v_birth := v_birth_text::date;
    exception when others then
      v_birth := null;
    end;
  end if;
  if v_birth is not null and (v_birth < date '1900-01-01' or v_birth > current_date) then
    v_birth := null;
  end if;

  insert into public.profiles (id, full_name, gender, date_of_birth, phone)
  values (
    new.id,
    left(nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''), 100),
    v_gender,
    v_birth,
    left(nullif(btrim(new.raw_user_meta_data ->> 'phone'), ''), 30)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- =========================================================
-- M2. Profils : colonnes modifiables, longueurs et dates
-- =========================================================
-- Le frontend ne modifie que current_level (Dashboard) ; les champs d'inscription restent modifiables.
revoke update on public.profiles from anon, authenticated;
grant update (full_name, gender, date_of_birth, phone, current_level) on public.profiles to authenticated;

alter table public.profiles drop constraint if exists profiles_full_name_length;
alter table public.profiles
  add constraint profiles_full_name_length check (char_length(full_name) <= 100) not valid;
alter table public.profiles validate constraint profiles_full_name_length;

alter table public.profiles drop constraint if exists profiles_phone_length;
alter table public.profiles
  add constraint profiles_phone_length check (char_length(phone) <= 30) not valid;
alter table public.profiles validate constraint profiles_phone_length;

alter table public.profiles drop constraint if exists profiles_date_of_birth_range;
alter table public.profiles
  add constraint profiles_date_of_birth_range
  check (date_of_birth between date '1900-01-01' and current_date) not valid;
alter table public.profiles validate constraint profiles_date_of_birth_range;

-- =========================================================
-- F1 + F2. Fonctions de déclencheur
-- =========================================================
alter function public.touch_updated_at() set search_path = '';
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;
revoke execute on function public.increment_tutor_usage() from public, anon;
grant execute on function public.increment_tutor_usage() to authenticated;

-- =========================================================
-- F3. Règles RLS : réservées aux élèves connectés, auth.uid() évalué une seule fois
-- =========================================================
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "progress_select_own" on public.lesson_progress;
create policy "progress_select_own" on public.lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "tutor_usage_select_own" on public.tutor_usage;
create policy "tutor_usage_select_own" on public.tutor_usage
  for select to authenticated using ((select auth.uid()) = user_id);

-- =========================================================
-- F4. Droits de table : uniquement ce que l'application utilise
-- =========================================================
revoke all on public.profiles, public.lesson_progress, public.tutor_usage from anon;
revoke insert, delete, truncate, references, trigger on public.profiles from authenticated;
revoke insert, update, delete, truncate, references, trigger on public.lesson_progress from authenticated;
revoke insert, update, delete, truncate, references, trigger on public.tutor_usage from authenticated;
