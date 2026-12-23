-- Products table
create table products (
  id uuid default gen_random_uuid() primary key,
  name_en text not null,
  name_am text,
  price numeric not null,
  image text,
  category text,
  stock integer default 1,
  origin text,
  age text,
  material text,
  condition text,
  region text,
  story text,
  description_en text,
  description_am text,
  is_sample boolean default false,
  created_at timestamp default now()
);

-- Orders table
create table orders (
  id uuid default gen_random_uuid() primary key,
  customer_name text not null,
  customer_email text,
  customer_phone text,
  customer_address text,
  items jsonb not null,
  total numeric not null,
  status text default 'pending',
  created_at timestamp default now()
);

-- Enable public read for products
alter table products enable row level security;
create policy "Anyone can read products" on products for select using (true);
create policy "Admin can do everything on products" on products for all using (true);

-- Enable public insert for orders, admin read
alter table orders enable row level security;
create policy "Anyone can create order" on orders for insert with check (true);
create policy "Admin can read orders" on orders for select using (true);
create policy "Admin can update orders" on orders for update using (true);
