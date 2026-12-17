-- RETOUR EN ARRIÈRE de 20261217010000_writing_submissions.sql, projet TEST uniquement.
-- S'arrête sans rien changer si un élève a déjà enregistré un texte.
-- Ensuite : node scripts/supabase-test.mjs migration repair --linked --status reverted 20261217010000
begin;
do $$
begin
  if exists (select 1 from public.writing_submissions) then
    raise exception 'ARRÊT : des textes d''élèves existent. Exportez-les avant tout retour en arrière.';
  end if;
end $$;
drop function public.save_writing_submission(text, text, text, jsonb, integer);
drop table public.writing_submissions;
commit;
