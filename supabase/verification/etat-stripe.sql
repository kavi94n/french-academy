-- État des paiements sur TEST, en LECTURE seule : aucun nom, aucune adresse, aucun identifiant d'élève.
-- Usage : node scripts/supabase-test.mjs db query --linked -f supabase/verification/etat-stripe.sql
-- Les identifiants de prix (price_...) ne sont pas secrets : à comparer avec le tableau de bord Stripe de test.
select 'prix ' || p.id as element,
       coalesce(p.stripe_price_id, 'MANQUANT') || ' · ' || p.price_cents || ' centimes' as valeur
  from public.plans p where p.price_cents > 0
union all
select 'lignes d''abonnement : ' || s.status
         || case when s.stripe_customer_id is null then ', sans client Stripe' else ', avec client Stripe' end
         || case when s.stripe_subscription_id is null then '' else ' et abonnement' end,
       count(*)::text
  from public.subscriptions s
 group by 1
union all
select 'appel direct a delete_my_account() par un eleve',
       case when has_function_privilege('authenticated', 'public.delete_my_account()', 'execute') then 'permis' else 'refuse' end
 order by 1;
