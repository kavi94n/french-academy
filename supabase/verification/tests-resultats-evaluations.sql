-- French Academy — tests de assessment_results / save_assessment_result(), PROJET TEST UNIQUEMENT
-- (french-academy-test, pheosjvetkelgtaprlyh). À exécuter APRÈS 20261129000000_assessment_results.sql.
-- JAMAIS sur un autre projet.
-- UNE seule transaction, terminée par ROLLBACK : rien n'est conservé, même en cas de succès.
-- Exécuté aussi en local sur PostgreSQL par scripts/test-db.mjs.

begin;

do $$
begin
  if (select count(*) from auth.users where email not like '%@test.invalid') > 50 then
    raise exception 'ARRÊT : cette base contient de nombreux comptes réels. Ces tests sont réservés au projet TEST.';
  end if;
end $$;

-- R01 : table protégée, droits exacts
do $$
begin
  if not (select relrowsecurity from pg_class where oid = 'public.assessment_results'::regclass) then
    raise exception 'ÉCHEC R01 : RLS inactive sur assessment_results';
  end if;
  if not has_table_privilege('authenticated', 'public.assessment_results', 'select') then
    raise exception 'ÉCHEC R01 : authenticated ne peut pas lire assessment_results';
  end if;
  if has_table_privilege('authenticated', 'public.assessment_results', 'insert')
     or has_table_privilege('authenticated', 'public.assessment_results', 'update')
     or has_table_privilege('authenticated', 'public.assessment_results', 'delete')
     or has_table_privilege('anon', 'public.assessment_results', 'select') then
    raise exception 'ÉCHEC R01 : droit d''écriture directe ou lecture anonyme sur assessment_results';
  end if;
  if not has_function_privilege('authenticated', 'public.save_assessment_result(text, text, text, integer, integer, jsonb, integer)', 'execute')
     or has_function_privilege('anon', 'public.save_assessment_result(text, text, text, integer, integer, jsonb, integer)', 'execute')
     or has_function_privilege('authenticated', 'public.assessment_skills_ok(jsonb, integer)', 'execute') then
    raise exception 'ÉCHEC R01 : droits d''exécution incorrects';
  end if;
end $$;

-- Sur TEST, l'inscription sur invitation peut être activée : adresses fictives invitées ici, annulées par le ROLLBACK.
insert into public.beta_invites (email, note) values
  ('eval-a@test.invalid', 'vérification'),
  ('eval-b@test.invalid', 'vérification')
on conflict (email) do nothing;

insert into auth.users (id, email, raw_user_meta_data) values
  ('a5a5a5a5-a5a5-4a5a-8a5a-a5a5a5a5a5a5', 'eval-a@test.invalid', '{"full_name": "Élève A"}'),
  ('b6b6b6b6-b6b6-4b6b-8b6b-b6b6b6b6b6b6', 'eval-b@test.invalid', '{"full_name": "Élève B"}');

set local role authenticated;

-- R02 : sans identité, refus 28000
select set_config('request.jwt.claims', '{"role": "authenticated"}', true);
do $$
begin
  begin
    perform public.save_assessment_result('stage', 'A1', 'A1.1', 8, 10);
    raise exception 'ÉCHEC R02 : appel sans identité accepté';
  exception when sqlstate '28000' then null;
  end;
end $$;

-- R03 : seuils calculés par le serveur
select set_config('request.jwt.claims', '{"sub": "a5a5a5a5-a5a5-4a5a-8a5a-a5a5a5a5a5a5", "role": "authenticated"}', true);
do $$
declare
  r record;
begin
  select * into r from public.save_assessment_result('stage', 'A1', 'A1.1', 7, 10);
  if r.passed is distinct from true then raise exception 'ÉCHEC R03 : 70 %% devrait valider l''étape'; end if;
  select * into r from public.save_assessment_result('stage', 'A1', 'A1.1', 6, 10);
  if r.passed is distinct from false then raise exception 'ÉCHEC R03 : 60 %% ne devrait pas valider l''étape'; end if;
  select * into r from public.save_assessment_result('level_exam', 'A1', 'A1-exam-1', 60, 100,
    '{"co": {"score": 20, "total": 25}, "ce": {"score": 20, "total": 25}, "pe": {"score": 10, "total": 25}, "po": {"score": 10, "total": 25}}', 3600);
  if r.passed is distinct from true then raise exception 'ÉCHEC R03 : examen 60/100 sans épreuve éliminatoire devrait réussir'; end if;
  select * into r from public.save_assessment_result('level_exam', 'A1', 'A1-exam-1', 60, 100,
    '{"co": {"score": 25, "total": 25}, "ce": {"score": 25, "total": 25}, "pe": {"score": 6, "total": 25}, "po": {"score": 4, "total": 25}}');
  if r.passed is distinct from false then raise exception 'ÉCHEC R03 : une épreuve sous 5/25 devrait faire échouer l''examen'; end if;
  select * into r from public.save_assessment_result('level_exam', 'A1', 'A1-exam-1', 49, 100,
    '{"co": {"score": 13, "total": 25}, "ce": {"score": 12, "total": 25}, "pe": {"score": 12, "total": 25}, "po": {"score": 12, "total": 25}}');
  if r.passed is distinct from false then raise exception 'ÉCHEC R03 : 49/100 devrait échouer'; end if;
  select * into r from public.save_assessment_result('placement', 'A2', 'placement-1', 12, 20);
  if r.passed is not null then raise exception 'ÉCHEC R03 : le positionnement n''a pas de réussite'; end if;
end $$;

-- R04 : entrées invalides refusées (22023), aucune ligne créée
do $$
declare
  n_before integer := (select count(*) from public.assessment_results);
  bad text[] := array[
    $q$select public.save_assessment_result('quiz', 'A1', 'x', 1, 2)$q$,
    $q$select public.save_assessment_result('stage', 'C1', 'x', 1, 2)$q$,
    $q$select public.save_assessment_result('stage', 'A1', 'x y', 1, 2)$q$,
    $q$select public.save_assessment_result('stage', 'A1', 'x', 3, 2)$q$,
    $q$select public.save_assessment_result('stage', 'A1', 'x', -1, 2)$q$,
    $q$select public.save_assessment_result('stage', 'A1', 'x', 1, 0)$q$,
    $q$select public.save_assessment_result('stage', 'A1', 'x', 1, 2, null, -5)$q$,
    $q$select public.save_assessment_result('level_exam', 'A1', 'x', 50, 100)$q$,
    $q$select public.save_assessment_result('level_exam', 'A1', 'x', 50, 100, '{"xx": {"score": 1, "total": 2}}')$q$,
    $q$select public.save_assessment_result('level_exam', 'A1', 'x', 50, 100, '{"co": {"score": 3, "total": 2}}')$q$,
    $q$select public.save_assessment_result('level_exam', 'A1', 'x', 50, 100, '{"co": {"score": "a", "total": 2}}')$q$,
    $q$select public.save_assessment_result('level_exam', 'A1', 'x', 50, 100, '{}')$q$,
    $q$select public.save_assessment_result('level_exam', 'A1', 'x', 50, 100, '[1]')$q$
  ];
  q text;
begin
  foreach q in array bad loop
    begin
      execute q;
      raise exception 'ÉCHEC R04 : entrée invalide acceptée : %', q;
    exception when sqlstate '22023' then null;
    end;
  end loop;
  if (select count(*) from public.assessment_results) <> n_before then
    raise exception 'ÉCHEC R04 : un appel invalide a créé une ligne';
  end if;
end $$;

-- R05 : écriture directe interdite (42501)
do $$
begin
  begin
    insert into public.assessment_results (kind, level, ref, score, total, passed)
    values ('stage', 'A1', 'A1.1', 10, 10, true);
    raise exception 'ÉCHEC R05 : insertion directe acceptée';
  exception when sqlstate '42501' then null;
  end;
  begin
    update public.assessment_results set score = 10;
    raise exception 'ÉCHEC R05 : modification directe acceptée';
  exception when sqlstate '42501' then null;
  end;
end $$;

-- R06 : B enregistre un résultat ; chaque élève ne lit que les siens
select set_config('request.jwt.claims', '{"sub": "b6b6b6b6-b6b6-4b6b-8b6b-b6b6b6b6b6b6", "role": "authenticated"}', true);
select public.save_assessment_result('skill_unit', 'A1', 'CO-A1-1', 5, 6);
do $$
begin
  if (select count(*) from public.assessment_results) <> 1
     or exists (select 1 from public.assessment_results where user_id <> 'b6b6b6b6-b6b6-4b6b-8b6b-b6b6b6b6b6b6') then
    raise exception 'ÉCHEC R06 : B voit des résultats qui ne sont pas les siens';
  end if;
end $$;
select set_config('request.jwt.claims', '{"sub": "a5a5a5a5-a5a5-4a5a-8a5a-a5a5a5a5a5a5", "role": "authenticated"}', true);
do $$
begin
  if (select count(*) from public.assessment_results) <> 6 then
    raise exception 'ÉCHEC R06 : A devrait voir exactement ses 6 tentatives (vu : %)', (select count(*) from public.assessment_results);
  end if;
end $$;

-- R07 : visiteur anonyme : ni lecture ni écriture
reset role;
set local role anon;
select set_config('request.jwt.claims', '{"role": "anon"}', true);
do $$
begin
  begin
    perform 1 from public.assessment_results;
    raise exception 'ÉCHEC R07 : anon lit assessment_results';
  exception when sqlstate '42501' then null;
  end;
  begin
    perform public.save_assessment_result('stage', 'A1', 'A1.1', 1, 1);
    raise exception 'ÉCHEC R07 : anon exécute save_assessment_result';
  exception when sqlstate '42501' then null;
  end;
end $$;

-- R08 : limite de 100 tentatives par jour (P0001 assessment_attempt_limit)
reset role;
set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "b6b6b6b6-b6b6-4b6b-8b6b-b6b6b6b6b6b6", "role": "authenticated"}', true);
do $$
begin
  for i in 2..100 loop
    perform public.save_assessment_result('stage', 'A1', 'A1.1', 1, 10);
  end loop;
  begin
    perform public.save_assessment_result('stage', 'A1', 'A1.1', 1, 10);
    raise exception 'ÉCHEC R08 : la 101e tentative de la journée a été acceptée';
  exception when sqlstate 'P0001' then
    if sqlerrm <> 'assessment_attempt_limit' then raise; end if;
  end;
end $$;

-- R09 : la suppression du compte efface les résultats (cascade), ceux de l'autre restent
reset role;
delete from auth.users where id = 'a5a5a5a5-a5a5-4a5a-8a5a-a5a5a5a5a5a5';
do $$
begin
  if exists (select 1 from public.assessment_results where user_id = 'a5a5a5a5-a5a5-4a5a-8a5a-a5a5a5a5a5a5') then
    raise exception 'ÉCHEC R09 : résultats de A conservés après suppression du compte';
  end if;
  if (select count(*) from public.assessment_results where user_id = 'b6b6b6b6-b6b6-4b6b-8b6b-b6b6b6b6b6b6') <> 100 then
    raise exception 'ÉCHEC R09 : résultats de B touchés';
  end if;
end $$;

select 'TOUS LES TESTS DES RÉSULTATS D''ÉVALUATION RÉUSSIS' as resultat;

rollback;
