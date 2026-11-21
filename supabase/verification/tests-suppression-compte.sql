-- French Academy — tests de delete_my_account(), PROJET TEST UNIQUEMENT (french-academy-test, pheosjvetkelgtaprlyh).
-- À exécuter APRÈS 20261124000000_delete_account.sql. JAMAIS sur un autre projet.
-- UNE seule transaction, terminée par ROLLBACK : rien n'est conservé, même en cas de succès.
-- Exécuté aussi en local sur PostgreSQL (PGlite) par scripts/test-db.mjs.

begin;

do $$
begin
  if (select count(*) from auth.users where email not like '%@test.invalid') > 50 then
    raise exception 'ARRÊT : cette base contient de nombreux comptes réels. Ces tests sont réservés au projet TEST.';
  end if;
end $$;

-- D01 : droits d'exécution
do $$
begin
  if not has_function_privilege('authenticated', 'public.delete_my_account()', 'execute') then
    raise exception 'ÉCHEC D01 : authenticated ne peut pas exécuter delete_my_account';
  end if;
  if has_function_privilege('anon', 'public.delete_my_account()', 'execute') then
    raise exception 'ÉCHEC D01 : anon peut exécuter delete_my_account';
  end if;
end $$;

insert into auth.users (id, email, raw_user_meta_data) values
  ('dddddddd-dddd-4ddd-8ddd-dddddddddddd', 'suppr-d@test.invalid', '{"full_name": "Élève D", "phone": "0600000000"}'),
  ('eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee', 'suppr-e@test.invalid', '{"full_name": "Élève E"}');

-- Chaque élève enregistre un résultat et un message au tuteur.
set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "dddddddd-dddd-4ddd-8ddd-dddddddddddd", "role": "authenticated"}', true);
select public.save_lesson_result('A1', 1, 2, 3);
select public.increment_tutor_usage();
select set_config('request.jwt.claims', '{"sub": "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee", "role": "authenticated"}', true);
select public.save_lesson_result('A1', 1, 1, 3);
select public.increment_tutor_usage();

-- D02 : sans identité, refus 28000
select set_config('request.jwt.claims', '{"role": "authenticated"}', true);
do $$
begin
  begin
    perform public.delete_my_account();
    raise exception 'ÉCHEC D02 : appel sans identité accepté';
  exception when sqlstate '28000' then null;
  end;
end $$;

-- D03 : D supprime son compte
select set_config('request.jwt.claims', '{"sub": "dddddddd-dddd-4ddd-8ddd-dddddddddddd", "role": "authenticated"}', true);
select public.delete_my_account();

reset role;

do $$
declare
  d uuid := 'dddddddd-dddd-4ddd-8ddd-dddddddddddd';
  e uuid := 'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee';
begin
  if exists (select 1 from auth.users where id = d)
     or exists (select 1 from public.profiles where id = d)
     or exists (select 1 from public.lesson_progress where user_id = d)
     or exists (select 1 from public.tutor_usage where user_id = d) then
    raise exception 'ÉCHEC D03 : données de D conservées après delete_my_account()';
  end if;
  if not exists (select 1 from auth.users where id = e)
     or not exists (select 1 from public.profiles where id = e)
     or not exists (select 1 from public.lesson_progress where user_id = e)
     or not exists (select 1 from public.tutor_usage where user_id = e) then
    raise exception 'ÉCHEC D04 : données de E touchées par la suppression du compte de D';
  end if;
end $$;

select 'TOUS LES TESTS DE SUPPRESSION RÉUSSIS' as resultat;

rollback;
