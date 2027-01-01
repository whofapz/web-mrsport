-- MR SPORT — setup Supabase: katalog jersey + CMS beranda/kontak/gambar.
-- Jalankan lewat Supabase Dashboard > SQL Editor > New query > paste semua > Run.
-- Aman dijalankan ulang (idempoten). Jangan hapus bagian admin_users.

-- 1. Tabel katalog (kolom sama dengan data/catalog.ts).
create table if not exists public.catalog (
  id text primary key,
  name text not null,
  base text not null,
  accent text not null,
  ink text not null,
  pattern text not null check (pattern in ('stripe','sash','half','yoke','pin','fade','block')),
  number text not null,
  note text not null,
  image text not null,
  sort_order int not null default 0
);

-- 2. Allowlist admin. Setelah akun Auth dibuat (lihat README), jalankan sekali:
--   insert into public.admin_users (user_id) values ('UUID-DARI-AUTH-USERS');
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admin_users enable row level security;

drop policy if exists "Admins can read own membership" on public.admin_users;
create policy "Admins can read own membership" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));

-- 3. Keamanan katalog: RLS aktif. Baca: siapa saja (website publik). Tulis: hanya UUID di admin_users.
alter table public.catalog enable row level security;

drop policy if exists "Public read catalog" on public.catalog;
create policy "Public read catalog" on public.catalog
  for select using (true);

drop policy if exists "Admin insert catalog" on public.catalog;
create policy "Admin insert catalog" on public.catalog
  for insert to authenticated with check (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

drop policy if exists "Admin update catalog" on public.catalog;
create policy "Admin update catalog" on public.catalog
  for update to authenticated using (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  ) with check (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

drop policy if exists "Admin delete catalog" on public.catalog;
create policy "Admin delete catalog" on public.catalog
  for delete to authenticated using (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

grant select on public.catalog to anon, authenticated;
grant insert, update, delete on public.catalog to authenticated;
grant select on public.admin_users to authenticated;

-- 4. Seed 6 desain awal. Gambar tetap memakai file public/images/catalog yang sudah ada.
insert into public.catalog (id, name, base, accent, ink, pattern, number, note, image, sort_order) values
  ('katalog1', 'Contoh Desain 01', '#8e1c2e', '#0d0d0f', '#f4f0e8', 'sash',   '10', 'Contoh desain jersey custom.', '/images/catalog/katalog1.jpg', 1),
  ('katalog2', 'Contoh Desain 02', '#f0df56', '#1c2d42', '#1c2d42', 'stripe', '7',  'Contoh desain jersey custom.', '/images/catalog/katalog2.jpg', 2),
  ('katalog3', 'Contoh Desain 03', '#273a4c', '#a7b8c9', '#f4f0e8', 'yoke',   '9',  'Contoh desain jersey custom.', '/images/catalog/katalog3.jpg', 3),
  ('katalog4', 'Contoh Desain 04', '#c22b41', '#1f1f24', '#f4f0e8', 'block',  '8',  'Contoh desain jersey custom.', '/images/catalog/katalog4.jpg', 4),
  ('katalog5', 'Contoh Desain 05', '#df5b3f', '#111114', '#f4f0e8', 'fade',   '11', 'Contoh desain jersey custom.', '/images/catalog/katalog5.jpg', 5),
  ('katalog6', 'Contoh Desain 06', '#17171b', '#c22b41', '#f4f0e8', 'pin',    '4',  'Contoh desain jersey custom.', '/images/catalog/katalog6.jpg', 6)
on conflict (id) do nothing;

-- 5. Konten CMS: teks beranda + kontak + URL gambar (editor di /admin tab Beranda/Kontak/Gambar).
create table if not exists public.content (
  key text primary key,
  value text not null
);
alter table public.content enable row level security;

drop policy if exists "Public read content" on public.content;
create policy "Public read content" on public.content
  for select using (true);

drop policy if exists "Admin insert content" on public.content;
create policy "Admin insert content" on public.content
  for insert to authenticated with check (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

drop policy if exists "Admin update content" on public.content;
create policy "Admin update content" on public.content
  for update to authenticated using (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  ) with check (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

drop policy if exists "Admin delete content" on public.content;
create policy "Admin delete content" on public.content
  for delete to authenticated using (
    exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

grant select on public.content to anon, authenticated;
grant insert, update, delete on public.content to authenticated;

-- 6. Storage untuk upload gambar dari dashboard admin.
insert into storage.buckets (id, name, public)
values ('catalog', 'catalog', true)
on conflict (id) do nothing;

drop policy if exists "Public read catalog images" on storage.objects;
create policy "Public read catalog images" on storage.objects
  for select using (bucket_id = 'catalog');

drop policy if exists "Admin upload catalog images" on storage.objects;
create policy "Admin upload catalog images" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'catalog' and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

drop policy if exists "Admin update catalog images" on storage.objects;
create policy "Admin update catalog images" on storage.objects
  for update to authenticated using (
    bucket_id = 'catalog' and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  ) with check (
    bucket_id = 'catalog' and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );

drop policy if exists "Admin delete catalog images" on storage.objects;
create policy "Admin delete catalog images" on storage.objects
  for delete to authenticated using (
    bucket_id = 'catalog' and exists (select 1 from public.admin_users where user_id = (select auth.uid()))
  );
