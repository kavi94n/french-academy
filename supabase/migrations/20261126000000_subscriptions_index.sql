-- French Academy — index de la clé étrangère subscriptions.plan_id
-- Conseil de performance Supabase (unindexed_foreign_keys) relevé sur french-academy-test après
-- 20261125000000_subscriptions.sql. Réexécutable sans erreur.
create index if not exists subscriptions_plan_id_idx on public.subscriptions (plan_id);
