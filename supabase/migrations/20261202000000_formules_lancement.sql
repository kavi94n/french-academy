-- French Academy — formules de lancement : essai de 24 h, puis accès payant uniquement.
-- À appliquer APRÈS 20261201000000_error_reports.sql. Réexécutable sans erreur.
--
-- Décision du responsable (30/11/2026), remplace « premier mois gratuit » :
--   - essai  : 24 heures à l'inscription, tous les cours (A1–B2) + 5 minutes de professeur IA ;
--   - après l'essai, sans paiement : AUCUN accès (formule « free » vide : aucun niveau, pas d'IA) ;
--   - cours    :  9,99 €/mois, tous les cours, sans professeur IA ;
--   - standard : 9,99 € (cours) + 14,99 € (professeur IA 210 min/semaine) = 24,98 €/mois ;
--   - premium  : 9,99 € (cours) + 29,99 € (professeur IA 420 min/semaine) = 39,98 €/mois ;
--   (un seul prix Stripe par formule, au total ; la page /abonnement affiche le détail cours + IA)
--   - paiement mensuel seulement pour l'instant.
--
-- Limite appliquée AUJOURD'HUI : des messages par jour (consume_tutor_message), car le professeur
-- actuel compte des messages, pas du temps. Équivalence retenue en attendant le serveur vocal :
-- 1 message ≈ 1 minute → essai 5, standard 30/jour (≈ 210/semaine), premium 60/jour (≈ 420/semaine).
-- tutor_weekly_minutes garde la valeur commerciale (affichée sur /abonnement), pas encore appliquée.
-- Limite connue : un essai qui chevauche minuit peut utiliser 5 messages chaque jour (10 au plus).
--
-- « free » et « trial » sont inactives : elles n'apparaissent pas dans la liste des formules à
-- acheter, mais restent utilisées par effective_plan_id(), my_entitlements() et la limite du tuteur.
-- stripe_price_id n'est jamais modifié ici (à renseigner après création des prix dans Stripe).
-- Les essais déjà ouverts (ancien mois gratuit) sont conservés jusqu'à leur date de fin.

alter table public.plans
  add column if not exists tutor_weekly_minutes integer
  check (tutor_weekly_minutes between 0 and 10080);

insert into public.plans (id, name_ta, price_cents, currency, billing_interval, levels, tutor_daily_limit, tutor_weekly_minutes, is_active, sort_order)
values
  ('free', 'இலவசம்', 0, 'eur', null, array[]::text[], 0, null, false, 0),
  ('trial', 'இலவசச் சோதனை', 0, 'eur', null, array['A1', 'A2', 'B1', 'B2'], 5, null, false, 0),
  ('cours', 'பாடங்கள்', 999, 'eur', 'month', array['A1', 'A2', 'B1', 'B2'], 0, 0, true, 1),
  ('standard', 'ஸ்டாண்டர்ட்', 2498, 'eur', 'month', array['A1', 'A2', 'B1', 'B2'], 30, 210, true, 2),
  ('premium', 'பிரீமியம்', 3998, 'eur', 'month', array['A1', 'A2', 'B1', 'B2'], 60, 420, true, 3)
on conflict (id) do update set
  name_ta = excluded.name_ta,
  price_cents = excluded.price_cents,
  currency = excluded.currency,
  billing_interval = excluded.billing_interval,
  levels = excluded.levels,
  tutor_daily_limit = excluded.tutor_daily_limit,
  tutor_weekly_minutes = excluded.tutor_weekly_minutes,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order;

-- Essai de 24 heures à l'inscription.
create or replace function public.start_trial()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.subscriptions (user_id, plan_id, status, trial_ends_at)
  values (new.id, 'trial', 'trialing', now() + interval '24 hours')
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke execute on function public.start_trial() from public, anon, authenticated;
