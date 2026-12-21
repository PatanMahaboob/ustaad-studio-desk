-- Ustaad Auto Spec studio desk: run once in Supabase (SQL Editor, New query, paste, Run).
-- Change the email address in the last line to yours before you run it.

-- 1. Who may use the desk
create table if not exists public.allowed_users (
  email text primary key check (email = lower(email))
);
alter table public.allowed_users enable row level security;
drop policy if exists "see own entry" on public.allowed_users;
create policy "see own entry" on public.allowed_users
  for select to authenticated using (email = lower(auth.jwt() ->> 'email'));

create or replace function public.is_staff() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.allowed_users where email = lower(auth.jwt() ->> 'email'));
$$;

-- 2. All desk records: stock, orders, bills, customers, vouchers, settings
create table if not exists public.records (
  col text not null check (col in ('stock','orders','bills','customers','vouchers','settings')),
  id text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by text,
  primary key (col, id)
);
alter table public.records enable row level security;
alter table public.records replica identity full;

create or replace function public.stamp_record() returns trigger
  language plpgsql as $$
begin
  new.updated_at := now();
  new.updated_by := auth.jwt() ->> 'email';
  return new;
end $$;
drop trigger if exists stamp_record on public.records;
create trigger stamp_record before insert or update on public.records
  for each row execute function public.stamp_record();

drop policy if exists "staff read" on public.records;
drop policy if exists "staff insert" on public.records;
drop policy if exists "staff update" on public.records;
drop policy if exists "staff delete" on public.records;
create policy "staff read"   on public.records for select to authenticated using (public.is_staff());
create policy "staff insert" on public.records for insert to authenticated with check (public.is_staff());
create policy "staff update" on public.records for update to authenticated using (public.is_staff()) with check (public.is_staff());
create policy "staff delete" on public.records for delete to authenticated using (public.is_staff());

-- 3. Live sync between devices
do $$ begin
  alter publication supabase_realtime add table public.records;
exception when duplicate_object then null; end $$;

-- 4. Your login: the same email (or ID@idDomain) you create under Authentication -> Users.
--    Add a line like this for each staff member. Write it in lower case.
insert into public.allowed_users (email) values ('your.email@example.com') on conflict do nothing;
