-- Copie des données du schéma public en JSON. LECTURE SEULE (un seul SELECT).
-- Contient des données personnelles : à garder hors du dépôt. auth.users n'est PAS copiée en entier
-- (mots de passe chiffrés) : seulement le nombre de comptes.
-- Toute nouvelle table de public doit être ajoutée ici (vérifié par npm run test:db).
select jsonb_build_object(
  'comptes', (select count(*) from auth.users),
  'app_settings', (select jsonb_agg(t) from public.app_settings t),
  'assessment_results', (select jsonb_agg(t) from public.assessment_results t),
  'beta_invites', (select jsonb_agg(t) from public.beta_invites t),
  'error_reports', (select jsonb_agg(t) from public.error_reports t),
  'lesson_progress', (select jsonb_agg(t) from public.lesson_progress t),
  'plans', (select jsonb_agg(t) from public.plans t),
  'profiles', (select jsonb_agg(t) from public.profiles t),
  'review_items', (select jsonb_agg(t) from public.review_items t),
  'subscriptions', (select jsonb_agg(t) from public.subscriptions t),
  'tutor_usage', (select jsonb_agg(t) from public.tutor_usage t),
  'vocab_progress', (select jsonb_agg(t) from public.vocab_progress t),
  'writing_submissions', (select jsonb_agg(t) from public.writing_submissions t)
) as donnees;
