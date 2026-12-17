-- French Academy — la suppression du compte passe uniquement par la fonction Edge delete-account.
-- À appliquer APRÈS 20261217010000_writing_submissions.sql. Réexécutable sans erreur.
--
-- ORDRE OBLIGATOIRE : 1. déployer delete-account ; 2. publier le site qui l'appelle ; 3. cette migration.
-- Appliquée trop tôt, elle empêcherait les élèves de supprimer leur compte.
--
-- Pourquoi : delete_my_account() ne peut pas interroger Stripe. Un élève pouvait supprimer un compte
-- encore facturé (paiement tout récent, abonnement unpaid, paused ou incomplete), et le mot de passe
-- n'était vérifié que par la page. delete-account fait ces deux contrôles sur le serveur.
--
-- La fonction SQL est conservée (retour en arrière : supabase/retour/server_account_deletion.sql), mais
-- aucun client ne peut plus l'exécuter. Aucune donnée n'est modifiée.

revoke execute on function public.delete_my_account() from public, anon, authenticated;
