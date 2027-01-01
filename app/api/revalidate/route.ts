import { revalidateTag } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { supabase, supabaseConfig } from "@/lib/supabase";

// Dipanggil dari dashboard admin setelah simpan supaya halaman publik langsung memakai data baru.
export async function POST(req: Request) {
  if (!supabase || !supabaseConfig) return Response.json({ error: "Supabase belum dikonfigurasi" }, { status: 500 });
  const token = req.headers.get("authorization")?.replace(/^Bearer /, "");
  if (!token) return Response.json({ error: "unauthorized" }, { status: 401 });

  const { data: { user } } = await supabase.auth.getUser(token);
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });

  // Cek keanggotaan admin memakai token user (RLS admin_users hanya mengizinkan baris sendiri).
  const scoped = createClient(supabaseConfig.url, supabaseConfig.key, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data } = await scoped.from("admin_users").select("user_id").eq("user_id", user.id).single();
  if (!data) return Response.json({ error: "forbidden" }, { status: 403 });

  revalidateTag("site-content", { expire: 0 });
  revalidateTag("catalog", { expire: 0 });
  return Response.json({ ok: true });
}
