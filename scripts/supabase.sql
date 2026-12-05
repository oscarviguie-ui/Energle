-- Energle: every database function and table the site relies on, in the order they were added. Each block is
-- safe to run again (create or replace / if not exists). Run in Supabase: SQL Editor -> New query -> paste -> Run.

-- ====================================================================================================
-- submit_score
-- ====================================================================================================
-- Energle: a result is saved only by the browser that holds the name (26 Nov 2026).
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.

create or replace function public.submit_score(p_username text, p_day integer, p_guesses integer, p_won boolean, p_key text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  c text;
begin
  if p_username is null or length(trim(p_username)) < 2 or p_key is null or length(p_key) < 32 then
    return 'bad';
  end if;
  -- the same check the rename window uses: claims a free name for this browser, 'other' if another browser holds it
  execute format('select public.claim_name(%L, %L)::text', p_username, p_key) into c;
  if c = 'other' then return 'taken'; end if;
  if c is distinct from 'mine' then return 'bad'; end if;
  if exists (select 1 from public.scores where username = p_username and day = p_day) then
    return 'dup';
  end if;
  begin
    insert into public.scores (username, day, guesses, won) values (p_username, p_day, p_guesses, p_won);
  exception when unique_violation then
    return 'dup';
  end;
  return 'ok';
end
$$;

revoke all on function public.submit_score(text, integer, integer, boolean, text) from public;
grant execute on function public.submit_score(text, integer, integer, boolean, text) to anon, authenticated;

-- From now on submit_score is the only way in: browsers can no longer add rows to scores directly.
revoke insert on public.scores from anon, authenticated;


-- ====================================================================================================
-- player_games
-- ====================================================================================================
-- Energle: a player's games, shared between their linked devices.
-- Each row is one puzzle (daily or archive) for one player key: the guesses in order, the clue cards bought, and
-- whether it is finished. Nobody reads the table directly (RLS on, no grants): the two functions below read and write
-- only the rows of the key they are given, and a key is a 32-character secret held by that player's devices.
-- So no other player can see anyone's guesses (or today's answer through them).

create table if not exists public.player_games (
  player_key  text        not null,
  day         integer     not null,
  src         text        not null default 'daily',
  guesses     text[]      not null default '{}',
  cards       jsonb,
  done        boolean     not null default false,
  updated_at  timestamptz not null default now(),
  primary key (player_key, day)
);
alter table public.player_games enable row level security;
revoke all on public.player_games from anon, authenticated;

-- write: a finished game is never overwritten, and a game never loses guesses
create or replace function public.save_game(p_key text, p_day integer, p_src text, p_guesses text[], p_cards jsonb, p_done boolean)
returns text language plpgsql security definer set search_path = public as $$
begin
  if p_key is null or p_key !~ '^[0-9a-f]{32,64}$' or p_day is null or p_day < 1 or p_day > 100000
     or coalesce(array_length(p_guesses, 1), 0) > 12 or p_src not in ('daily', 'archive')
     or pg_column_size(p_cards) > 8000 then
    return 'bad';
  end if;
  insert into player_games as g (player_key, day, src, guesses, cards, done)
  values (p_key, p_day, p_src, coalesce(p_guesses, '{}'), p_cards, coalesce(p_done, false))
  on conflict (player_key, day) do update
    set guesses = excluded.guesses, cards = excluded.cards, done = excluded.done, src = excluded.src, updated_at = now()
    where not g.done
      and coalesce(array_length(excluded.guesses, 1), 0) >= coalesce(array_length(g.guesses, 1), 0);
  return 'ok';
end $$;

-- read: this key's games from a given day on
create or replace function public.load_games(p_key text, p_from integer)
returns table (day integer, src text, guesses text[], cards jsonb, done boolean)
language sql security definer set search_path = public stable as $$
  select g.day, g.src, g.guesses, g.cards, g.done from player_games g
  where p_key ~ '^[0-9a-f]{32,64}$' and g.player_key = p_key and g.day >= coalesce(p_from, 1)
  order by g.day
$$;

revoke all on function public.save_game(text, integer, text, text[], jsonb, boolean) from public;
revoke all on function public.load_games(text, integer) from public;
grant execute on function public.save_game(text, integer, text, text[], jsonb, boolean) to anon, authenticated;
grant execute on function public.load_games(text, integer) to anon, authenticated;


-- ====================================================================================================
-- player_devices
-- ====================================================================================================
-- Energle: the devices a player uses, so each one can show "On 2 devices: this Mac, an iPhone".
-- A device is a random id kept in that browser, with a plain label ("iPhone · Safari") and when it was last seen.
-- Nobody reads the table directly: touch_device records the calling device under the key it is given and returns
-- that key's devices. The key is the player's secret, so only their own devices can see the list.

create table if not exists public.player_devices (
  player_key  text        not null,
  device_id   text        not null,
  label       text,
  first_seen  timestamptz not null default now(),
  last_seen   timestamptz not null default now(),
  primary key (player_key, device_id)
);
alter table public.player_devices enable row level security;
revoke all on public.player_devices from anon, authenticated;

create or replace function public.touch_device(p_key text, p_device text, p_label text)
returns table (device_id text, label text, last_seen timestamptz)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
begin
  if p_key is null or p_key !~ '^[0-9a-f]{32,64}$' or p_device is null or p_device !~ '^[0-9a-f]{16,64}$' then return; end if;
  -- a device that moved to another key (linked) leaves its old one
  delete from player_devices d where d.device_id = p_device and d.player_key <> p_key;
  insert into player_devices as d (player_key, device_id, label)
  values (p_key, p_device, left(coalesce(p_label, ''), 40))
  on conflict (player_key, device_id) do update set label = excluded.label, last_seen = now();
  return query select d.device_id, d.label, d.last_seen from player_devices d
    where d.player_key = p_key order by d.last_seen desc limit 10;
end $$;

revoke all on function public.touch_device(text, text, text) from public;
grant execute on function public.touch_device(text, text, text) to anon, authenticated;


