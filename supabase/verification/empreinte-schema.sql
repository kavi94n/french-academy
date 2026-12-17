-- Empreinte du schéma public : colonnes, contraintes, index, règles RLS, droits, fonctions (sans leurs
-- commentaires), déclencheurs et formules. LECTURE SEULE : un seul SELECT, aucune donnée d'élève.
-- Utilisé par scripts/compare-schema.mjs pour comparer TEST aux migrations locales.
with items as (
  select 'colonne' as genre, c.relname || '.' || a.attname as nom,
         concat_ws(' ', format_type(a.atttypid, a.atttypmod), a.attnotnull, a.attidentity, pg_get_expr(d.adbin, d.adrelid), a.attacl::text) as def
    from pg_attribute a join pg_class c on c.oid = a.attrelid
    left join pg_attrdef d on d.adrelid = c.oid and d.adnum = a.attnum
   where c.relnamespace = 'public'::regnamespace and c.relkind = 'r' and a.attnum > 0 and not a.attisdropped
  union all
  -- contype 'n' (NOT NULL) n'existe qu'à partir de PostgreSQL 18 ; déjà couvert par attnotnull
  select 'contrainte', conrelid::regclass || '.' || conname, pg_get_constraintdef(oid)
    from pg_constraint where connamespace = 'public'::regnamespace and contype <> 'n'
  union all
  select 'index', indexname, indexdef from pg_indexes where schemaname = 'public'
  union all
  select 'regle', tablename || '.' || policyname, concat_ws(' ', cmd, permissive, roles::text, qual, with_check)
    from pg_policies where schemaname = 'public'
  union all
  select 'table', relname, concat_ws(' ', relrowsecurity, relforcerowsecurity,
         (select string_agg(x::text, ',' order by x::text) from unnest(relacl) x))
    from pg_class where relnamespace = 'public'::regnamespace and relkind in ('r', 'v', 'm', 'S')
  union all
  select 'fonction', p.oid::regprocedure::text,
         concat_ws(' ', prosecdef, provolatile, proconfig::text, pg_get_function_result(p.oid), pg_get_function_arguments(p.oid),
         (select string_agg(x::text, ',' order by x::text) from unnest(proacl) x),
         regexp_replace(regexp_replace(prosrc, '--[^\n]*', '', 'g'), '\s+', '', 'g'))
    from pg_proc p where pronamespace = 'public'::regnamespace
  union all
  select 'declencheur', tgrelid::regclass || '.' || tgname, pg_get_triggerdef(t.oid) || tgenabled::text
    from pg_trigger t join pg_class c on c.oid = t.tgrelid
   where not tgisinternal and (c.relnamespace = 'public'::regnamespace or c.oid = 'auth.users'::regclass)
  union all
  select 'formule', id, concat_ws(' ', name_ta, price_cents, currency, billing_interval, levels::text, tutor_daily_limit, tutor_weekly_minutes, is_active, sort_order)
    from public.plans
)
select genre, nom, md5(def) as empreinte from items order by genre, nom collate "C";
