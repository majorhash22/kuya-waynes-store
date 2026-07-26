create extension if not exists "uuid-ossp";

create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  description text,
  category text not null,
  price_cents integer not null check (price_cents >= 0),
  image_url text,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.new_arrivals (
  id uuid primary key default uuid_generate_v4(),
  item_name text not null,
  description text not null,
  image_url text,
  published_at timestamptz not null default now(),
  is_published boolean not null default false,
  created_by uuid references auth.users(id)
);

create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  stripe_session_id text unique,
  customer_email text,
  fulfilment text not null check (fulfilment in ('pickup', 'delivery')),
  status text not null default 'pending',
  total_cents integer not null check (total_cents >= 0),
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.new_arrivals enable row level security;
alter table public.orders enable row level security;

create policy "Public can view active products"
on public.products for select
using (is_active = true);

create policy "Public can view published arrivals"
on public.new_arrivals for select
using (is_published = true);

create policy "Authenticated staff manage products"
on public.products for all
to authenticated
using (true)
with check (true);

create policy "Authenticated staff manage arrivals"
on public.new_arrivals for all
to authenticated
using (true)
with check (true);
