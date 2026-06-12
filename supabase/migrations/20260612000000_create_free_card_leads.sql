create table free_card_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null,
  card_type text,
  format text,
  source_path text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text
);

alter table free_card_leads enable row level security;
-- No policies: only the service-role key writes/reads this table.
