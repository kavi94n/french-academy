-- Historique des migrations, sous forme d'instructions INSERT exactes. LECTURE SEULE (un seul SELECT).
-- Utilisé par scripts/backup-test.mjs, qui en fait le fichier de retour en arrière.
select version, name,
       format('insert into supabase_migrations.schema_migrations (version, statements, name, created_by, idempotency_key, rollback) values (%L, %L::text[], %L, %L, %L, %L::text[]);',
              version, statements, name, created_by, idempotency_key, rollback) as restauration
  from supabase_migrations.schema_migrations
 order by version;
