-- French Academy — tests de la période de lancement gratuite, PROJET TEST UNIQUEMENT (pheosjvetkelgtaprlyh).
-- À exécuter APRÈS 20261128000000_launch_offer.sql. UNE transaction terminée par ROLLBACK : les dates
-- restent vides (offre non démarrée) et aucune donnée n'est conservée.

begin;

do $$
begin
  if (select count(*) from auth.users where email not like '%@test.invalid') > 50 then
    raise exception 'ARRÊT : cette base contient de nombreux comptes réels. Ces tests sont réservés au projet TEST.';
  end if;
  if (select active from public.launch_offer()) then
    raise exception 'ÉCHEC L01 : l''offre de lancement ne doit pas être démarrée par défaut';
  end if;
  if not has_function_privilege('anon', 'public.launch_offer()', 'execute')
     or has_function_privilege('authenticated', 'public.launch_offer_active()', 'execute')
     or has_function_privilege('authenticated', 'public.setting_timestamp(text)', 'execute')
     or has_table_privilege('authenticated', 'public.app_settings', 'UPDATE') then
    raise exception 'ÉCHEC L02 : droits incorrects';
  end if;
end $$;

insert into auth.users (id, email, raw_user_meta_data)
values ('c1c1c1c1-c1c1-4c1c-8c1c-c1c1c1c1c1c1', 'lancement@test.invalid', '{"full_name": "Lancement"}');
update public.subscriptions set trial_ends_at = now() - interval '1 second' where user_id = 'c1c1c1c1-c1c1-4c1c-8c1c-c1c1c1c1c1c1';

-- Hors période : formule gratuite
set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "c1c1c1c1-c1c1-4c1c-8c1c-c1c1c1c1c1c1", "role": "authenticated"}', true);
do $$
begin
  if (select plan_id from public.my_entitlements()) <> 'free' then
    raise exception 'ÉCHEC L03 : formule gratuite attendue hors période';
  end if;
end $$;

-- Période ouverte (hier -> dans 30 jours)
reset role;
update public.app_settings set value = to_jsonb((now() - interval '1 day')::text) where key = 'launch_free_start';
update public.app_settings set value = to_jsonb((now() + interval '30 days')::text) where key = 'launch_free_end';

set local role authenticated;
select set_config('request.jwt.claims', '{"sub": "c1c1c1c1-c1c1-4c1c-8c1c-c1c1c1c1c1c1", "role": "authenticated"}', true);
do $$
declare
  e record;
begin
  select * into e from public.my_entitlements();
  if e.plan_id <> 'premium' or e.levels <> array['A1', 'A2', 'B1', 'B2'] then
    raise exception 'ÉCHEC L04 : tout doit être ouvert pendant la période (%)', row_to_json(e);
  end if;
  if not (select active from public.launch_offer()) then
    raise exception 'ÉCHEC L05 : offre non signalée active';
  end if;
  begin
    update public.app_settings set value = 'null'::jsonb where key = 'launch_free_end';
    raise exception 'ÉCHEC L06 : un élève a pu modifier les dates';
  exception when insufficient_privilege then null;
  end;
end $$;

select 'TOUS LES TESTS DE L''OFFRE DE LANCEMENT RÉUSSIS' as resultat;

rollback;
