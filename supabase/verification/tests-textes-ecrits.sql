-- French Academy — tests de writing_submissions / save_writing_submission(), PROJET TEST UNIQUEMENT
-- (french-academy-test, pheosjvetkelgtaprlyh). À exécuter APRÈS 20261217010000_writing_submissions.sql.
-- UNE seule transaction, terminée par ROLLBACK : rien n'est conservé, même en cas de succès.
-- Exécuté aussi en local sur PostgreSQL par scripts/test-db.mjs.

begin;

do $$
begin
  if (select count(*) from auth.users where email not like '%@test.invalid') > 50 then
    raise exception 'ARRÊT : cette base contient de nombreux comptes réels. Ces tests sont réservés au projet TEST.';
  end if;
  if not (select relrowsecurity from pg_class where oid = 'public.writing_submissions'::regclass) then
    raise exception 'ÉCHEC W01 : RLS inactive';
  end if;
end $$;

-- Sur TEST, l'inscription sur invitation peut être activée : adresses fictives invitées ici, annulées par le ROLLBACK.
insert into public.beta_invites (email, note) values
  ('texte-a@test.invalid', 'vérification'),
  ('texte-b@test.invalid', 'vérification')
on conflict (email) do nothing;

insert into auth.users (id, email, raw_user_meta_data) values
  ('c7c7c7c7-c7c7-4c7c-8c7c-c7c7c7c7c7c7', 'texte-a@test.invalid', '{"full_name": "Élève A"}'),
  ('d8d8d8d8-d8d8-4d8d-8d8d-d8d8d8d8d8d8', 'texte-b@test.invalid', '{"full_name": "Élève B"}');

set local role authenticated;

-- W02 : l'élève A enregistre et relit son texte ; écriture directe et données invalides refusées
select set_config('request.jwt.claims', '{"sub": "c7c7c7c7-c7c7-4c7c-8c7c-c7c7c7c7c7c7", "role": "authenticated"}', true);
do $$
begin
  perform public.save_writing_submission('A1', 'ee-a1-1', 'Je m''appelle Priya.', '{"ok": true}', 18);
  if (select count(*) from public.writing_submissions) <> 1 then
    raise exception 'ÉCHEC W02 : texte non relu';
  end if;
  begin
    insert into public.writing_submissions (level, unit_ref, body) values ('A1', 'ee-a1-1', 'x');
    raise exception 'ÉCHEC W02 : écriture directe acceptée';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.save_writing_submission('A1', 'ee-a2-1', 'x');
    raise exception 'ÉCHEC W02 : niveau incohérent accepté';
  exception when sqlstate '22023' then null;
  end;
end $$;

-- W03 : l'élève B ne voit pas le texte de A
select set_config('request.jwt.claims', '{"sub": "d8d8d8d8-d8d8-4d8d-8d8d-d8d8d8d8d8d8", "role": "authenticated"}', true);
do $$
begin
  if exists (select 1 from public.writing_submissions) then
    raise exception 'ÉCHEC W03 : texte d''un autre élève visible';
  end if;
end $$;

-- W04 : visiteur refusé
set local role anon;
do $$
begin
  begin
    perform 1 from public.writing_submissions;
    raise exception 'ÉCHEC W04 : lecture anonyme acceptée';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.save_writing_submission('A1', 'ee-a1-1', 'x');
    raise exception 'ÉCHEC W04 : appel anonyme accepté';
  exception when insufficient_privilege then null;
  end;
end $$;

reset role;
select 'TOUS LES TESTS DES TEXTES ÉCRITS RÉUSSIS' as resultat;
rollback;
