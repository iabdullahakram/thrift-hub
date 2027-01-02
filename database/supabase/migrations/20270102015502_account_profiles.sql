-- Account preferences are not privileged roles. All writes must belong to the authenticated account.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 2 and 60),
  account_mode text not null default 'buyer' check (account_mode in ('buyer', 'seller')),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated, public;
grant select, insert, update (display_name, account_mode) on public.profiles to authenticated;
-- INSERT privileges are column-limited to prevent overriding created_at.
revoke insert on public.profiles from authenticated;
grant insert (id, display_name, account_mode) on public.profiles to authenticated;
create policy "Read own profile" on public.profiles for select to authenticated
using ((select auth.uid()) = id);
create policy "Insert own profile" on public.profiles for insert to authenticated
with check ((select auth.uid()) = id);
create policy "Update own profile" on public.profiles for update to authenticated
using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
