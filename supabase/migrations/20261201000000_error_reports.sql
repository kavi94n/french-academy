-- French Academy — signalements d'erreurs envoyés par les élèves (bouton « ⚠️ பிழையைத் தெரிவி »).
-- À appliquer APRÈS 20261130000000_review_items.sql. Réexécutable sans erreur.
--
-- Principe (comme review_items) :
--   - l'élève connecté LIT ses propres signalements (RLS) et n'écrit JAMAIS directement dans la table ;
--   - une seule fonction SECURITY DEFINER, submit_error_report, qui prend l'élève dans la session
--     (auth.uid()), vérifie chaque champ et limite à 20 signalements par 24 heures et par élève ;
--   - le propriétaire lit et traite tous les signalements depuis le tableau de bord Supabase
--     (colonne status : new → seen → fixed / rejected) ; aucun élève ne voit ceux des autres ;
--   - tout disparaît avec le compte (cascade sur auth.users).
--
-- Contenu : l'adresse de la page, une catégorie, le texte concerné (300 caractères au plus) et le
-- commentaire de l'élève (1 000 caractères au plus). Aucune autre donnée personnelle.

create table if not exists public.error_reports (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  page text not null,
  category text not null,
  excerpt text,
  comment text not null,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  constraint error_reports_page check (page ~ '^/[A-Za-z0-9/_.?=&%:-]{0,199}$'),
  constraint error_reports_category check (category in ('translation', 'french', 'audio', 'exercise', 'other')),
  constraint error_reports_texts check (
    char_length(btrim(comment)) between 1 and 1000
    and (excerpt is null or char_length(excerpt) <= 300)
  ),
  constraint error_reports_status check (status in ('new', 'seen', 'fixed', 'rejected'))
);

create index if not exists error_reports_user_idx on public.error_reports (user_id, created_at);
create index if not exists error_reports_status_idx on public.error_reports (status, created_at);

alter table public.error_reports enable row level security;

drop policy if exists "error_reports_select_own" on public.error_reports;
create policy "error_reports_select_own" on public.error_reports
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- Droits explicites : lecture seule pour l'élève connecté, rien pour les visiteurs.
revoke all on table public.error_reports from public, anon, authenticated;
grant select on table public.error_reports to authenticated;

-- Envoi d'un signalement ; renvoie son numéro. Erreurs : 'not authenticated', 'invalid error report',
-- 'error_report_limit' (plus de 20 envois en 24 heures).
create or replace function public.submit_error_report(p_page text, p_category text, p_comment text, p_excerpt text default null)
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_count integer;
  v_id bigint;
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_page is null or p_category is null or p_comment is null
     or p_page !~ '^/[A-Za-z0-9/_.?=&%:-]{0,199}$'
     or p_category not in ('translation', 'french', 'audio', 'exercise', 'other')
     or char_length(btrim(p_comment)) not between 1 and 1000
     or (p_excerpt is not null and char_length(p_excerpt) > 300) then
    raise exception 'invalid error report' using errcode = '22023';
  end if;

  -- Une écriture à la fois par élève : la limite de 20 par 24 heures reste exacte.
  perform pg_advisory_xact_lock(hashtext('error_reports:' || v_user::text));
  select count(*) into v_count
    from public.error_reports e
   where e.user_id = v_user and e.created_at > now() - interval '24 hours';
  if v_count >= 20 then
    raise exception 'error_report_limit' using errcode = 'P0001';
  end if;

  insert into public.error_reports (user_id, page, category, excerpt, comment)
  values (v_user, p_page, p_category, nullif(btrim(p_excerpt), ''), btrim(p_comment))
  returning id into v_id;
  return v_id;
end;
$$;

revoke all on function public.submit_error_report(text, text, text, text) from public, anon;
grant execute on function public.submit_error_report(text, text, text, text) to authenticated;
