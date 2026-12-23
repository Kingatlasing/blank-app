-- Mythfall and Delvewar online data: shared maps, clans and season progress.
-- Paste all of this into Supabase's SQL Editor and press Run once.
-- Each player gets an anonymous sign-in, so nobody needs an account to play; rules below let players change only their own rows.

create table if not exists public.players (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 24),
  created_at timestamptz not null default now()
);

create table if not exists public.maps (
  id bigint generated always as identity primary key,
  game text not null check (game in ('mythfall', 'delvewar')),
  name text not null check (char_length(name) between 1 and 40),
  author uuid not null default auth.uid() references public.players(id) on delete cascade,
  data jsonb not null check (pg_column_size(data) < 200000),
  plays int not null default 0,
  likes int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.clans (
  id bigint generated always as identity primary key,
  game text not null check (game in ('mythfall', 'delvewar')),
  name text not null check (char_length(name) between 2 and 24),
  tag text not null check (char_length(tag) between 2 and 5),
  leader uuid not null default auth.uid() references public.players(id) on delete cascade,
  trophies int not null default 0,
  defense jsonb,
  created_at timestamptz not null default now(),
  unique (game, name)
);

create table if not exists public.clan_members (
  clan_id bigint not null references public.clans(id) on delete cascade,
  player_id uuid not null default auth.uid() references public.players(id) on delete cascade,
  trophies int not null default 0,
  joined_at timestamptz not null default now(),
  primary key (clan_id, player_id)
);

create table if not exists public.season (
  player_id uuid not null default auth.uid() references public.players(id) on delete cascade,
  game text not null check (game in ('mythfall', 'delvewar')),
  season text not null,
  xp int not null default 0 check (xp >= 0 and xp < 1000000),
  claimed int[] not null default '{}',
  updated_at timestamptz not null default now(),
  primary key (player_id, game, season)
);

alter table public.players enable row level security;
alter table public.maps enable row level security;
alter table public.clans enable row level security;
alter table public.clan_members enable row level security;
alter table public.season enable row level security;

-- anyone signed in can read; only the owner writes their own rows
create policy "read players" on public.players for select to authenticated using (true);
create policy "own player" on public.players for insert to authenticated with check (id = auth.uid());
create policy "rename self" on public.players for update to authenticated using (id = auth.uid());

create policy "read maps" on public.maps for select to authenticated using (true);
create policy "share map" on public.maps for insert to authenticated with check (author = auth.uid());
create policy "delete own map" on public.maps for delete to authenticated using (author = auth.uid());

create policy "read clans" on public.clans for select to authenticated using (true);
create policy "make clan" on public.clans for insert to authenticated with check (leader = auth.uid());
create policy "leader edits clan" on public.clans for update to authenticated using (leader = auth.uid());
create policy "leader deletes clan" on public.clans for delete to authenticated using (leader = auth.uid());

create policy "read members" on public.clan_members for select to authenticated using (true);
create policy "join clan" on public.clan_members for insert to authenticated with check (player_id = auth.uid());
create policy "update own membership" on public.clan_members for update to authenticated using (player_id = auth.uid());
create policy "leave clan" on public.clan_members for delete to authenticated using (player_id = auth.uid());

create policy "read own season" on public.season for select to authenticated using (player_id = auth.uid());
create policy "start season" on public.season for insert to authenticated with check (player_id = auth.uid());
create policy "update own season" on public.season for update to authenticated using (player_id = auth.uid());

-- counting a play or a like on someone else's map without letting them edit it
create or replace function public.map_played(map_id bigint) returns void language sql security definer set search_path = public as
$$ update public.maps set plays = plays + 1 where id = map_id; $$;
create or replace function public.map_liked(map_id bigint) returns void language sql security definer set search_path = public as
$$ update public.maps set likes = likes + 1 where id = map_id; $$;
grant execute on function public.map_played(bigint), public.map_liked(bigint) to authenticated;
