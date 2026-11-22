-- French Academy — bêta privée : inscriptions réservées aux adresses invitées (interrupteur).
-- À appliquer APRÈS 20261126000000_subscriptions_index.sql. Réexécutable sans erreur.
--
-- DÉSACTIVÉ par défaut (app_settings.beta_invite_only = false) : aucun changement de comportement.
-- Activation (décision du responsable, éditeur SQL du projet) :
--   insert into public.beta_invites (email, note) values ('eleve@exemple.fr', 'bêta 1');
--   update public.app_settings set value = 'true' where key = 'beta_invite_only';
-- Une inscription non invitée échoue alors dans la base (Supabase Auth répond « Database error
-- saving new user ») : aucun compte n'est créé.
--
-- Aucune donnée de ces tables n'est accessible aux clients (anon, authenticated) : RLS active,
-- aucune règle, aucun droit. Gestion par l'éditeur SQL ou service_role.

create table if not exists public.beta_invites (
  email      text primary key check (email = lower(btrim(email)) and char_length(email) between 3 and 254),
  invited_at timestamptz not null default now(),
  note       text check (char_length(note) <= 200)
);

create table if not exists public.app_settings (
  key   text primary key check (key ~ '^[a-z_]{1,50}$'),
  value jsonb not null
);

insert into public.app_settings (key, value) values ('beta_invite_only', 'false'::jsonb)
on conflict (key) do nothing;

alter table public.beta_invites enable row level security;
alter table public.app_settings enable row level security;

revoke all on public.beta_invites, public.app_settings from anon, authenticated, service_role;
grant select, insert, delete on public.beta_invites to service_role;
grant select on public.app_settings to service_role;

create or replace function public.enforce_beta_invite()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if coalesce((select s.value = 'true'::jsonb from public.app_settings s where s.key = 'beta_invite_only'), false)
     and not exists (select 1 from public.beta_invites i where i.email = lower(btrim(new.email))) then
    raise exception 'beta_invite_required' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

revoke execute on function public.enforce_beta_invite() from public, anon, authenticated;

drop trigger if exists on_auth_user_beta_invite on auth.users;
create trigger on_auth_user_beta_invite
  before insert on auth.users
  for each row execute function public.enforce_beta_invite();
