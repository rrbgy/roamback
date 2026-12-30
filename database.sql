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