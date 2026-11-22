-- French Academy — tests de l'inscription sur invitation, PROJET TEST UNIQUEMENT (pheosjvetkelgtaprlyh).
-- À exécuter APRÈS 20261127000000_beta_invites.sql. UNE transaction terminée par ROLLBACK : le réglage
-- (désactivé) et les données restent inchangés. Exécuté aussi en local (PGlite) par scripts/test-db.mjs.

begin;

do $$
begin
  if (select count(*) from auth.users where email not like '%@test.invalid') > 50 then
    raise exception 'ARRÊT : cette base contient de nombreux comptes réels. Ces tests sont réservés au projet TEST.';
  end if;
  if (select value from public.app_settings where key = 'beta_invite_only') is distinct from 'false'::jsonb then
    raise exception 'ÉCHEC I01 : le mode invitation devrait être désactivé par défaut';
  end if;
  if has_table_privilege('authenticated', 'public.beta_invites', 'SELECT') or has_table_privilege('anon', 'public.beta_invites', 'SELECT')
     or has_table_privilege('authenticated', 'public.app_settings', 'UPDATE') or has_function_privilege('authenticated', 'public.enforce_beta_invite()', 'execute') then
    raise exception 'ÉCHEC I02 : invitations ou réglages accessibles aux clients';
  end if;
end $$;

-- Mode activé, une seule adresse invitée
insert into public.beta_invites (email, note) values ('beta-invite@test.invalid', 'vérification');
update public.app_settings set value = 'true'::jsonb where key = 'beta_invite_only';

insert into auth.users (id, email, raw_user_meta_data)
values ('b1b1b1b1-b1b1-4b1b-8b1b-b1b1b1b1b1b1', ' Beta-Invite@Test.invalid', '{"full_name": "Invité"}');

do $$
begin
  begin
    insert into auth.users (id, email, raw_user_meta_data)
    values ('b2b2b2b2-b2b2-4b2b-8b2b-b2b2b2b2b2b2', 'beta-intrus@test.invalid', '{}');
    raise exception 'ÉCHEC I03 : adresse non invitée acceptée';
  exception when sqlstate 'P0001' then
    if sqlerrm <> 'beta_invite_required' then raise; end if;
  end;
  if not exists (select 1 from public.subscriptions where user_id = 'b1b1b1b1-b1b1-4b1b-8b1b-b1b1b1b1b1b1') then
    raise exception 'ÉCHEC I04 : l''invité n''a pas reçu son essai';
  end if;
  if exists (select 1 from auth.users where id = 'b2b2b2b2-b2b2-4b2b-8b2b-b2b2b2b2b2b2') then
    raise exception 'ÉCHEC I05 : compte non invité créé';
  end if;
end $$;

select 'TOUS LES TESTS D''INVITATION RÉUSSIS' as resultat;

rollback;
