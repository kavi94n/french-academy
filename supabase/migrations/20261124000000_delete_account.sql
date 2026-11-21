-- French Academy — suppression du compte par l'élève (RGPD, droit à l'effacement, art. 17)
-- À appliquer APRÈS 20261119000000_init.sql, 20261122000000_hardening.sql et 20261123000000_api_grants.sql.
-- Réexécutable sans erreur (create or replace, grant/revoke idempotents).
--
-- delete_my_account() supprime la ligne auth.users de l'utilisateur connecté, et lui seul.
-- Les données de public (profiles, lesson_progress, tutor_usage) disparaissent par ON DELETE CASCADE
-- (clés étrangères vérifiées sur french-academy-test le 22/11/2026) ; les tables internes d'Auth
-- (identities, sessions, refresh_tokens…) ont aussi leurs propres cascades vers auth.users.
--
-- Constat sur french-academy-test : le rôle postgres (propriétaire de la fonction) n'est pas
-- superutilisateur mais possède le droit DELETE sur auth.users (propriétaire supabase_auth_admin).
--
-- Sécurité :
--   - aucun paramètre : impossible de viser un autre compte ;
--   - refus si l'appel n'est pas authentifié (28000) ;
--   - exécutable par authenticated seulement (ni PUBLIC, ni anon) ;
--   - l'interface redemande le mot de passe avant l'appel (contrôle côté client, en plus).

create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  delete from auth.users where id = v_user;
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
