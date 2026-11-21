-- French Academy — droits de lecture de l'API (constat sur french-academy-test, PostgreSQL 17.12)
-- PRÉPARÉE, NON APPLIQUÉE. À appliquer APRÈS 20261119000000_init.sql et 20261122000000_hardening.sql.
-- Réexécutable sans erreur (grant et revoke sont idempotents).
--
-- Constat : sur les projets Supabase récents, les tables créées dans public ne reçoivent par défaut,
-- pour anon / authenticated / service_role, que TRUNCATE, REFERENCES, TRIGGER et MAINTAIN
-- (relacl constaté : authenticated=Dxtm avant hardening, authenticated=m après). Sans SELECT, un
-- élève connecté ne peut lire ni son profil ni sa progression, et ne peut pas non plus modifier son
-- niveau (un UPDATE … WHERE id = … exige le droit de lecture). La RLS filtre les lignes, mais le rôle
-- doit d'abord avoir le droit de lire la table.
--
-- Cette migration :
--   - accorde SELECT à authenticated sur les trois tables (la RLS limite chacun à ses lignes) ;
--   - retire MAINTAIN (VACUUM, ANALYZE, REINDEX, LOCK TABLE…) à authenticated : inutile aux élèves ;
--   - ne donne rien à anon, ne touche à aucune règle RLS, n'ajoute aucun droit d'écriture.
--     Les écritures restent : save_lesson_result() et increment_tutor_usage() (SECURITY DEFINER),
--     et l'UPDATE limité aux 5 colonnes de profiles accordé par 20261122000000_hardening.sql.

grant select on public.profiles, public.lesson_progress, public.tutor_usage to authenticated;

revoke maintain on public.profiles, public.lesson_progress, public.tutor_usage from authenticated;
