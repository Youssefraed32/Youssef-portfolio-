create table posts (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  excerpt     text not null default '',
  body        text not null default '',
  cover_image text,
  published   boolean not null default false,
  published_at timestamptz not null default now(),
  created_at  timestamptz not null default now()
);

alter table posts enable row level security;

-- Public can read published posts
create policy "Public can view published posts"
  on posts for select
  using (published = true);

-- Authenticated users have full access
create policy "Authenticated users can manage posts"
  on posts for all
  to authenticated
  using (true)
  with check (true);
