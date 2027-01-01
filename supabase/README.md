# Setup Supabase untuk dashboard MR SPORT

1. Buat project di [supabase.com/dashboard](https://supabase.com/dashboard).
2. Buka **Authentication → Users → Add user → Create new user**. Buat akun admin dengan email dan password kuat. Signup publik tidak dipakai; boleh dimatikan di **Authentication → Providers → Email**.
3. Buka **SQL Editor → New query**, paste isi `supabase/setup.sql` (termasuk `content` table untuk editor CMS), lalu **Run**. Kalau pernah menjalankan versi lama, jalankan ulang seluruh file ini agar tabel dan policy CMS ikut dibuat.
4. Ambil UUID user dari **Authentication → Users**. Di SQL Editor jalankan:
   ```sql
   insert into public.admin_users (user_id) values ('UUID-ADMIN-DI-SINI');
   ```
   Langkah allowlist ini wajib. Login saja tidak cukup untuk edit.
5. Buka **Project Settings → API**. Salin Project URL dan `anon` / publishable key (jangan pakai `service_role`).
6. Buat `.env.local` di root project:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://PROJECT-ID.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=ANON-ATAU-PUBLISHABLE-KEY
   ```
   Restart `npm run dev` sesudah mengubah env.
7. Untuk deploy, tambahkan dua env var yang sama di Vercel → Project → Settings → Environment Variables, lalu redeploy.
8. Buka `/admin`, masuk pakai email/password tadi. Tab yang tersedia: **Katalog** (desain jersey), **Beranda** (semua teks halaman depan), **Kontak** (nomor WA, alamat, jam, sosmed, peta), **Gambar** (logo, foto hero, foto printing/jahit/sewa). Setelah simpan, halaman publik memperbarui dalam ±1 menit.

`public/images/catalog/*.jpg` tetap jadi gambar awal. Upload baru disimpan di public Storage bucket `catalog`; jangan taruh `service_role` key di browser/env `NEXT_PUBLIC_*`.
