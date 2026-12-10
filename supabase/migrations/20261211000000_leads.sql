-- Enquiries from the website. Only the server function can read or write
-- them: row level security is on and there are no public policies.
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  source      text not null default 'contact',
  name        text not null,
  phone       text not null,
  email       text,
  city        text,
  space_type  text,
  budget      text,
  start_when  text,
  message     text,
  page        text,
  ip_hash     text,
  status      text not null default 'new',
  emailed_at  timestamptz
);

alter table public.leads enable row level security;

create index if not exists leads_ip_recent on public.leads (ip_hash, created_at desc);
create index if not exists leads_created on public.leads (created_at desc);
