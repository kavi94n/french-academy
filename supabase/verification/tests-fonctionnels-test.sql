-- French Academy — tests fonctionnels, PROJET TEST UNIQUEMENT (french-academy-test, pheosjvetkelgtaprlyh).
-- À exécuter APRÈS les 3 migrations (20261119000000_init.sql, 20261122000000_hardening.sql,
-- puis 20261123000000_api_grants.sql).
-- JAMAIS sur un autre projet.
--
-- UNE seule transaction, terminée par ROLLBACK : les élèves fictifs et toutes les écritures
-- disparaissent à la fin, même en cas de succès. Au premier test raté, une erreur « ÉCHEC … »
-- s'affiche et rien n'est conservé.
-- Succès : aucune erreur ; la ligne « TOUS LES TESTS FONCTIONNELS RÉUSSIS » est produite juste avant
-- le rollback (l'éditeur peut n'afficher que « Success. No rows returned », résultat du rollback).
-- Après une erreur, la transaction reste en échec sur la connexion : exécuter « rollback; » seul.
--
-- Élèves fictifs (adresses @test.invalid) : A et B, plus des comptes d'inscription piégée.
-- Les identités sont simulées comme le fait PostgREST : rôle « authenticated » + claims JWT.
-- Ce script est aussi exécuté en local sur PostgreSQL (PGlite) par scripts/test-db.mjs.

begin;

-- Garde-fou COMPLÉMENTAIRE seulement : arrêt si la base contient plus de 50 comptes hors @test.invalid.
-- Il NE PROUVE PAS qu'il s'agit du projet TEST. La seule vérification fiable : la référence
-- pheosjvetkelgtaprlyh (adresse du navigateur, ou get_project avant l'exécution).
do $$
begin
  if (select count(*) from auth.users where email not like '%@test.invalid') > 50 then
    raise exception 'ARRÊT : cette base contient de nombreux comptes réels. Ces tests sont réservés au projet TEST.';
  end if;
end $$;

-- ---------------------------------------------------------------- droits de table (rôle postgres)
-- Sur les projets récents, rien n'est accordé d'office : ces droits viennent des migrations.
do $$
declare
  t text;
  p text;
begin
  foreach t in array array['profiles', 'lesson_progress', 'tutor_usage'] loop
    if not has_table_privilege('authenticated', 'public.' || t, 'SELECT') then
      raise exception 'ÉCHEC G01 : authenticated ne peut pas lire %', t;
    end if;
    if has_table_privilege('authenticated', 'public.' || t, 'MAINTAIN') then
      raise exception 'ÉCHEC G02 : authenticated garde MAINTAIN sur %', t;
    end if;
    foreach p in array array['INSERT', 'DELETE', 'TRUNCATE', 'REFERENCES', 'TRIGGER'] loop
      if has_table_privilege('authenticated', 'public.' || t, p) then
        raise exception 'ÉCHEC G03 : authenticated a le droit % sur %', p, t;
      end if;
    end loop;
    if t <> 'profiles' and has_table_privilege('authenticated', 'public.' || t, 'UPDATE') then
      raise exception 'ÉCHEC G03 : authenticated a le droit UPDATE sur %', t;
    end if;
    foreach p in array array['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'TRUNCATE', 'REFERENCES', 'TRIGGER', 'MAINTAIN'] loop
      if has_table_privilege('anon', 'public.' || t, p) then
        raise exception 'ÉCHEC G04 : anon a le droit % sur %', p, t;
      end if;
    end loop;
  end loop;
  if (select string_agg(column_name, ',' order by column_name) from information_schema.column_privileges
       where table_schema = 'public' and table_name = 'profiles' and grantee = 'authenticated'
         and privilege_type = 'UPDATE')
     is distinct from 'current_level,date_of_birth,full_name,gender,phone' then
    raise exception 'ÉCHEC G05 : colonnes modifiables du profil incorrectes';
  end if;
end $$;

-- ---------------------------------------------------------------- inscription (rôle postgres)
insert into auth.users (id, email, raw_user_meta_data) values
  ('aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'eleve-a@test.invalid',
   '{"full_name": "Élève A", "gender": "female", "date_of_birth": "2001-04-12", "phone": "+33 6 12 34 56 78"}'),
  ('bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'eleve-b@test.invalid', '{"full_name": "Élève B"}'),
  ('cccccccc-cccc-4ccc-8ccc-000000000001', 'piege-1@test.invalid', '{"gender": "Male", "date_of_birth": "2025-02-30"}'),
  ('cccccccc-cccc-4ccc-8ccc-000000000002', 'piege-2@test.invalid', '{"date_of_birth": "31/12/2000", "full_name": ""}'),
  ('cccccccc-cccc-4ccc-8ccc-000000000003', 'piege-3@test.invalid', '{"date_of_birth": "1899-12-31", "gender": "robot"}'),
  ('cccccccc-cccc-4ccc-8ccc-000000000004', 'piege-4@test.invalid', '{"date_of_birth": "2999-01-01"}');
insert into auth.users (id, email, raw_user_meta_data)
values ('cccccccc-cccc-4ccc-8ccc-000000000005', 'piege-5@test.invalid',
        jsonb_build_object('full_name', repeat('x', 300), 'phone', repeat('9', 50)));

do $$
declare
  p record;
begin
  select * into p from public.profiles where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  if p.full_name is distinct from 'Élève A' or p.gender is distinct from 'female'
     or p.date_of_birth is distinct from date '2001-04-12' or p.phone is distinct from '+33 6 12 34 56 78'
     or p.current_level is distinct from 'A1' then
    raise exception 'ÉCHEC I01 : profil de l''inscription valide incorrect';
  end if;
  if (select count(*) from public.profiles where id::text like 'cccccccc-%') <> 5 then
    raise exception 'ÉCHEC I02 : une inscription aux métadonnées invalides a échoué';
  end if;
  if exists (select 1 from public.profiles where id::text like 'cccccccc-%'
              and (gender is not null or date_of_birth is not null)) then
    raise exception 'ÉCHEC I03 : genre ou date invalide conservé';
  end if;
  if (select char_length(full_name) from public.profiles where id = 'cccccccc-cccc-4ccc-8ccc-000000000005') <> 100
     or (select char_length(phone) from public.profiles where id = 'cccccccc-cccc-4ccc-8ccc-000000000005') <> 30 then
    raise exception 'ÉCHEC I04 : nom ou téléphone non tronqué';
  end if;
  if (select full_name from public.profiles where id = 'cccccccc-cccc-4ccc-8ccc-000000000002') is not null then
    raise exception 'ÉCHEC I05 : nom vide non converti en NULL';
  end if;
end $$;

-- ---------------------------------------------------------------- élève A
set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", "role": "authenticated"}', true);

do $$
declare
  refused boolean;
  n integer;
  bad record;
begin
  -- Quiz : meilleur score conservé, atomiquement
  if public.save_lesson_result('A1', 3, 2, 5) is distinct from true then raise exception 'ÉCHEC Q01 : premier résultat non enregistré'; end if;
  if public.save_lesson_result('A1', 3, 4, 5) is distinct from true then raise exception 'ÉCHEC Q02 : meilleur score non enregistré'; end if;
  if public.save_lesson_result('A1', 3, 3, 5) is distinct from false then raise exception 'ÉCHEC Q03 : score inférieur accepté'; end if;
  if public.save_lesson_result('A1', 3, 4, 5) is distinct from false then raise exception 'ÉCHEC Q04 : score égal compté comme amélioration'; end if;
  if (select score from public.lesson_progress where level = 'A1' and lesson_id = 3) <> 4 then
    raise exception 'ÉCHEC Q05 : meilleur score écrasé';
  end if;

  -- Valeurs invalides : toutes refusées (22023), aucune ligne créée
  for bad in select * from (values
      ('C1', 1, 1, 5), ('a1', 1, 1, 5), ('A1', 0, 1, 5), ('A1', 501, 1, 5),
      ('A1', 1, 1, 0), ('A1', 1, 1, 101), ('A1', 1, -1, 5), ('A1', 1, 6, 5),
      (null, 1, 1, 5), ('A1', null, 1, 5), ('A1', 1, null, 5), ('A1', 1, 1, null)
    ) as v(level, lesson_id, score, total)
  loop
    refused := false;
    begin
      perform public.save_lesson_result(bad.level, bad.lesson_id, bad.score, bad.total);
    exception when invalid_parameter_value then refused := true;
    end;
    if not refused then
      raise exception 'ÉCHEC Q06 : valeur invalide acceptée (%, %, %, %)', bad.level, bad.lesson_id, bad.score, bad.total;
    end if;
  end loop;
  if (select count(*) from public.lesson_progress) <> 1 then raise exception 'ÉCHEC Q07 : ligne créée par un appel invalide'; end if;

  -- Ancien chemin du frontend (écriture directe) : refusé
  refused := false;
  begin
    insert into public.lesson_progress (user_id, level, lesson_id, score, total)
    values (auth.uid(), 'A1', 9, 999, 999);
  exception when insufficient_privilege then refused := true;
  end;
  if not refused then raise exception 'ÉCHEC Q08 : insertion directe dans lesson_progress acceptée'; end if;
  refused := false;
  begin update public.lesson_progress set score = 100; exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC Q09 : modification directe de lesson_progress acceptée'; end if;
  refused := false;
  begin delete from public.lesson_progress; exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC Q10 : suppression directe dans lesson_progress acceptée'; end if;

  -- Profil : lecture et modification limitées
  if (select count(*) from public.profiles) <> 1 then raise exception 'ÉCHEC P01 : A voit d''autres profils'; end if;
  update public.profiles set current_level = 'B1' where id = auth.uid();
  get diagnostics n = row_count;
  if n <> 1 then raise exception 'ÉCHEC P02 : changement de niveau refusé'; end if;
  update public.profiles set full_name = 'piraté' where id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'ÉCHEC P03 : A modifie le profil de B'; end if;
  refused := false;
  begin update public.profiles set created_at = now() - interval '10 years' where id = auth.uid();
  exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC P04 : created_at modifiable'; end if;
  refused := false;
  begin update public.profiles set full_name = repeat('y', 101) where id = auth.uid();
  exception when check_violation then refused := true; end;
  if not refused then raise exception 'ÉCHEC P05 : nom de plus de 100 caractères accepté'; end if;
  refused := false;
  begin update public.profiles set date_of_birth = current_date + 1 where id = auth.uid();
  exception when check_violation then refused := true; end;
  if not refused then raise exception 'ÉCHEC P06 : date de naissance future acceptée'; end if;

  -- MAINTAIN retiré : LOCK TABLE (qui l'exige, à défaut d'un droit d'écriture) est refusé
  refused := false;
  begin lock table public.lesson_progress in access exclusive mode;
  exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC G06 : LOCK TABLE (MAINTAIN) accepté sur lesson_progress'; end if;
  refused := false;
  begin lock table public.profiles in access exclusive mode;
  exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC G07 : LOCK TABLE (MAINTAIN) accepté sur profiles'; end if;

  -- Compteur du tuteur
  if public.increment_tutor_usage() <> 1 or public.increment_tutor_usage() <> 2 then
    raise exception 'ÉCHEC T01 : compteur du tuteur incorrect';
  end if;
  refused := false;
  begin insert into public.tutor_usage (user_id, count) values (auth.uid(), 0);
  exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC T02 : écriture directe dans tutor_usage acceptée'; end if;
end $$;

-- ---------------------------------------------------------------- élève B
select set_config('request.jwt.claims', '{"sub": "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", "role": "authenticated"}', true);

do $$
begin
  if public.save_lesson_result('A1', 3, 1, 5) is distinct from true then
    raise exception 'ÉCHEC B01 : B ne peut pas enregistrer son propre résultat';
  end if;
  if (select count(*) from public.lesson_progress) <> 1
     or (select score from public.lesson_progress) <> 1 then
    raise exception 'ÉCHEC B02 : B voit la progression de A';
  end if;
  if (select count(*) from public.tutor_usage) <> 0 then raise exception 'ÉCHEC B03 : B voit le compteur de A'; end if;
  if public.increment_tutor_usage() <> 1 then raise exception 'ÉCHEC B04 : compteur de B mélangé avec celui de A'; end if;
end $$;

-- ---------------------------------------------------------------- sans identité, puis visiteur anon
select set_config('request.jwt.claims', '{"role": "authenticated"}', true);

do $$
declare refused boolean := false;
begin
  begin perform public.save_lesson_result('A1', 1, 1, 5);
  exception when invalid_authorization_specification then refused := true; end;
  if not refused then raise exception 'ÉCHEC N01 : résultat enregistré sans identité'; end if;
end $$;

reset role;
set local role anon;
select set_config('request.jwt.claims', '{"role": "anon"}', true);

do $$
declare refused boolean;
begin
  refused := false;
  begin perform 1 from public.profiles; exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC N02 : profils lisibles sans connexion'; end if;
  refused := false;
  begin perform 1 from public.lesson_progress; exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC N03 : progression lisible sans connexion'; end if;
  refused := false;
  begin perform public.save_lesson_result('A1', 1, 1, 5); exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC N04 : save_lesson_result appelable sans connexion'; end if;
  refused := false;
  begin perform public.increment_tutor_usage(); exception when insufficient_privilege then refused := true; end;
  if not refused then raise exception 'ÉCHEC N05 : increment_tutor_usage appelable sans connexion'; end if;
end $$;

-- ---------------------------------------------------------------- contrôles finaux (rôle postgres)
reset role;

do $$
begin
  if (select score from public.lesson_progress where user_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa') <> 4
     or (select score from public.lesson_progress where user_id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb') <> 1 then
    raise exception 'ÉCHEC F01 : scores de A et B mélangés';
  end if;
  delete from auth.users where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  if exists (select 1 from public.profiles where id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')
     or exists (select 1 from public.lesson_progress where user_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa')
     or exists (select 1 from public.tutor_usage where user_id = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa') then
    raise exception 'ÉCHEC F02 : données de A conservées après suppression du compte';
  end if;
  if not exists (select 1 from public.lesson_progress where user_id = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb') then
    raise exception 'ÉCHEC F03 : données de B supprimées avec le compte de A';
  end if;
end $$;

select 'TOUS LES TESTS FONCTIONNELS RÉUSSIS' as resultat;

rollback;
