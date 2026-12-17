-- RETOUR EN ARRIÈRE de 20261218000000_server_account_deletion.sql, projet TEST uniquement.
-- Rend aux élèves connectés l'appel direct à delete_my_account(), SANS vérification Stripe :
-- à éviter dès que de vrais paiements existent. Aucune donnée n'est modifiée.
-- Ensuite : node scripts/supabase-test.mjs migration repair --linked --status reverted 20261218000000
begin;
grant execute on function public.delete_my_account() to authenticated;
commit;
