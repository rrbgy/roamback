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