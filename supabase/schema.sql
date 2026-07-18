-- Run this file in the Supabase SQL Editor before deploying.
create extension if not exists pgcrypto;

create table if not exists public.teams (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'My clinical team',
  owner_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.team_members (
  team_id uuid not null references public.teams(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  created_at timestamptz not null default now(),
  primary key (team_id, user_id)
);

create table if not exists public.clinical_briefs (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.teams(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete restrict,
  topic text not null,
  issuing_body text not null,
  published_at text not null,
  source_url text not null,
  change_summary text not null,
  practice_impact text not null default '',
  review_required text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists clinical_briefs_team_created_idx on public.clinical_briefs (team_id, created_at desc);

-- Public, shareable workspace used by the no-sign-in version of the app.
-- Never store patient-identifiable information in this table.
create table if not exists public.public_update_briefs (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  issuing_body text not null,
  published_at text not null,
  source_url text not null,
  change_summary text not null,
  practice_impact text not null default '',
  review_required text not null,
  created_at timestamptz not null default now()
);

alter table public.public_update_briefs enable row level security;
create policy "public can view public update briefs" on public.public_update_briefs for select using (true);
create policy "public can create public update briefs" on public.public_update_briefs for insert with check (true);

create or replace function public.is_team_member(check_team_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.team_members where team_id = check_team_id and user_id = auth.uid());
$$;

create or replace function public.create_personal_team()
returns trigger language plpgsql security definer set search_path = public as $$
declare new_team_id uuid;
begin
  insert into public.teams (name, owner_id) values ('My clinical team', new.id) returning id into new_team_id;
  insert into public.team_members (team_id, user_id, role) values (new_team_id, new.id, 'owner');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.create_personal_team();

alter table public.teams enable row level security;
alter table public.team_members enable row level security;
alter table public.clinical_briefs enable row level security;

create policy "members can view their teams" on public.teams for select using (public.is_team_member(id));
create policy "members can view team membership" on public.team_members for select using (user_id = auth.uid() or public.is_team_member(team_id));
create policy "members can view briefs" on public.clinical_briefs for select using (public.is_team_member(team_id));
create policy "members can create briefs" on public.clinical_briefs for insert with check (public.is_team_member(team_id) and created_by = auth.uid());
create policy "members can update briefs" on public.clinical_briefs for update using (public.is_team_member(team_id)) with check (public.is_team_member(team_id));

-- Add a colleague after they have signed in at least once.
-- Replace the values, then run this statement in the Supabase SQL Editor:
-- insert into public.team_members (team_id, user_id)
-- select '<your-team-id>', id from auth.users where email = 'colleague@clinic.com';
