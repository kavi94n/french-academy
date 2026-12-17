-- French Academy — tests des abonnements et limites, PROJET TEST UNIQUEMENT (french-academy-test, pheosjvetkelgtaprlyh).
-- À exécuter APRÈS 20261202000000_formules_lancement.sql (essai de 24 h, puis accès payant). JAMAIS sur un autre projet.
-- UNE seule transaction, terminée par ROLLBACK : rien n'est conservé, même en cas de succès.
-- Exécuté aussi en local sur PostgreSQL (PGlite) par scripts/test-db.mjs.

begin;

do $$
begin
  if (select count(*) from auth.users where email not like '%@test.invalid') > 50 then
    raise exception 'ARRÊT : cette base contient de nombreux comptes réels. Ces tests sont réservés au projet TEST.';
  end if;
end $$;

-- S01 : droits de table et d'exécution
do $$
begin
  if not has_table_privilege('anon', 'public.plans', 'SELECT') or not has_table_privilege('authenticated', 'public.plans', 'SELECT') then
    raise exception 'ÉCHEC S01 : plans illisibles';
  end if;
  if has_table_privilege('anon', 'public.subscriptions', 'SELECT') then
    raise exception 'ÉCHEC S01 : anon lit subscriptions';
  end if;
  if has_table_privilege('authenticated', 'public.subscriptions', 'INSERT') or has_table_privilege('authenticated', 'public.subscriptions', 'UPDATE')
     or has_table_privilege('authenticated', 'public.subscriptions', 'DELETE') or has_table_privilege('authenticated', 'public.plans', 'UPDATE') then
    raise exception 'ÉCHEC S01 : authenticated peut écrire abonnements ou formules';
  end if;
  if not has_table_privilege('service_role', 'public.subscriptions', 'UPDATE') or has_table_privilege('service_role', 'public.subscriptions', 'DELETE') then
    raise exception 'ÉCHEC S01 : droits de service_role incorrects';
  end if;
  if has_function_privilege('authenticated', 'public.effective_plan_id(uuid)', 'execute')
     or has_function_privilege('authenticated', 'public.start_trial()', 'execute')
     or has_function_privilege('anon', 'public.my_entitlements()', 'execute')
     or has_function_privilege('anon', 'public.consume_tutor_message()', 'execute')
     or not has_function_privilege('authenticated', 'public.consume_tutor_message()', 'execute') then
    raise exception 'ÉCHEC S01 : droits d''exécution incorrects';
  end if;
end $$;

-- S02 : inscription -> essai de 24 heures (formule trial)
insert into auth.users (id, email, raw_user_meta_data) values
  ('f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1', 'abo-f@test.invalid', '{"full_name": "Élève F"}'),
  ('f2f2f2f2-f2f2-4f2f-8f2f-f2f2f2f2f2f2', 'abo-g@test.invalid', '{"full_name": "Élève G"}');

do $$
begin
  if not exists (select 1 from public.subscriptions where user_id = 'f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1'
                 and plan_id = 'trial' and status = 'trialing'
                 and trial_ends_at between now() + interval '24 hours' - interval '1 minute' and now() + interval '24 hours') then
    raise exception 'ÉCHEC S02 : essai de 24 heures non créé à l''inscription';
  end if;
end $$;

-- S03 : droits de F pendant l'essai (rôle authenticated)
set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1", "role": "authenticated"}', true);
do $$
declare
  e record;
begin
  select * into e from public.my_entitlements();
  if e.plan_id <> 'trial' or not e.is_trial or e.levels <> array['A1', 'A2', 'B1', 'B2'] or e.tutor_daily_limit <> 5 then
    raise exception 'ÉCHEC S03 : droits pendant l''essai incorrects (%)', row_to_json(e);
  end if;
  if (select count(*) from public.subscriptions) <> 1 then
    raise exception 'ÉCHEC S03 : F voit d''autres abonnements que le sien';
  end if;
  update public.subscriptions set status = 'active';
  raise exception 'ÉCHEC S03 : F a pu modifier son abonnement';
exception when insufficient_privilege then null;
end $$;

-- S03B : pendant l'essai, 5 messages au professeur IA, pas un de plus
do $$
declare
  r record;
  i integer;
begin
  for i in 1..5 loop
    select * into r from public.consume_tutor_message();
    if not r.allowed or r.used <> i or r.daily_limit <> 5 then
      raise exception 'ÉCHEC S03B : message % refusé à tort pendant l''essai (%)', i, row_to_json(r);
    end if;
  end loop;
  select * into r from public.consume_tutor_message();
  if r.allowed or r.used <> 5 then
    raise exception 'ÉCHEC S03B : 6e message accepté pendant l''essai (%)', row_to_json(r);
  end if;
end $$;

-- S04 : fin d'essai (rôle postgres) -> formule gratuite VIDE : aucun niveau, aucun message
reset role;
delete from public.tutor_usage where user_id = 'f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1';
update public.subscriptions set trial_ends_at = now() - interval '1 second' where user_id = 'f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1';

set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1", "role": "authenticated"}', true);
do $$
declare
  r record;
  i integer;
begin
  if (select plan_id from public.my_entitlements()) <> 'free'
     or (select levels from public.my_entitlements()) <> array[]::text[] then
    raise exception 'ÉCHEC S04 : après l''essai, l''accès devrait être fermé (aucun niveau)';
  end if;
  select * into r from public.consume_tutor_message();
  if r.allowed or r.used <> 0 or r.daily_limit <> 0 then
    raise exception 'ÉCHEC S04 : message accepté sans abonnement (%)', row_to_json(r);
  end if;
end $$;

-- S05 : paiement simulé par service_role (comme le webhook), puis suppression de compte bloquée
reset role;
set local role service_role;
update public.subscriptions
  set plan_id = 'premium', status = 'active', current_period_end = now() + interval '1 month',
      stripe_customer_id = 'cus_test_fictif', stripe_subscription_id = 'sub_test_fictif'
  where user_id = 'f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1';

reset role;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1", "role": "authenticated"}', true);
do $$
begin
  if (select plan_id from public.my_entitlements()) <> 'premium' then
    raise exception 'ÉCHEC S05 : abonnement payé non pris en compte';
  end if;
  if not (select allowed from public.consume_tutor_message()) then
    raise exception 'ÉCHEC S05 : limite premium non appliquée';
  end if;
  begin
    perform public.delete_my_account();
    raise exception 'ÉCHEC S05 : compte supprimé malgré un abonnement payant actif';
  exception when sqlstate 'P0001' then
    if sqlerrm <> 'active_paid_subscription' then raise; end if;
  end;
end $$;

-- S06 : G (essai) supprime son compte -> abonnement supprimé en cascade
select set_config('request.jwt.claims', '{"sub": "f2f2f2f2-f2f2-4f2f-8f2f-f2f2f2f2f2f2", "role": "authenticated"}', true);
select public.delete_my_account();

reset role;
do $$
begin
  if exists (select 1 from public.subscriptions where user_id = 'f2f2f2f2-f2f2-4f2f-8f2f-f2f2f2f2f2f2') then
    raise exception 'ÉCHEC S06 : abonnement conservé après suppression du compte';
  end if;
  if not exists (select 1 from auth.users where id = 'f1f1f1f1-f1f1-4f1f-8f1f-f1f1f1f1f1f1') then
    raise exception 'ÉCHEC S06 : compte de F supprimé';
  end if;
end $$;

select 'TOUS LES TESTS D''ABONNEMENT RÉUSSIS' as resultat;

rollback;
