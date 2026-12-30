create table reports (
  id uuid primary key default gen_random_uuid(),
  status text,
  name text,
  description text,
  last_seen text,
  phone text,
  photo text
);

alter table reports enable row level security;

create policy "anyone can read" on reports
  for select using (true);

create policy "anyone can add" on reports
  for insert with check (true);

create table sightings (
  id uuid primary key default gen_random_uuid(),
  report_id uuid references reports(id),
  place text,
  seen_when text,
  note text,
  created_at timestamptz default now()
);

alter table sightings enable row level security;

create policy "anyone can read sightings" on sightings
  for select using (true);

create policy "anyone can add sightings" on sightings
  for insert with check (true);

grant select, insert on public.sightings to anon;

create table report_codes (
  report_id uuid primary key references reports(id),
  code text not null
);

alter table report_codes enable row level security;

create policy "anyone can add a code" on report_codes
  for insert with check (true);

grant insert on public.report_codes to anon;

create function change_status(target_id uuid, owner_code text, new_status text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  update reports set status = new_status
  where id = target_id
  and exists (select 1 from report_codes where report_id = target_id and code = owner_code);
  return found;
end;
$$;

grant execute on function change_status(uuid, text, text) to anon;