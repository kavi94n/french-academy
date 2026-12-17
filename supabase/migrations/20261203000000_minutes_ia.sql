-- French Academy — minutes du professeur IA réduites (décision du responsable, 1er décembre 2026).
-- À appliquer APRÈS 20261202000000_formules_lancement.sql. Réexécutable sans erreur.
--
-- Pourquoi : avec une voix « serveur » (Azure) ou une IA vocale en temps réel, 30 min/jour à 14,99 €
-- ne serait pas rentable si l'élève utilise toutes ses minutes (calcul : docs Claire — voix).
--   - standard : 9,99 € (cours) + 14,99 € (professeur IA 10 min/jour = 70 min/semaine) = 24,98 €/mois ;
--   - premium  : 9,99 € (cours) + 29,99 € (professeur IA 20 min/jour = 140 min/semaine) = 39,98 €/mois.
-- Les prix ne changent pas. La limite appliquée reste en messages par jour (1 message ≈ 1 minute)
-- jusqu'à la mesure des vraies minutes de voix.

update public.plans set tutor_daily_limit = 10, tutor_weekly_minutes = 70 where id = 'standard';
update public.plans set tutor_daily_limit = 20, tutor_weekly_minutes = 140 where id = 'premium';
