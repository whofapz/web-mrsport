"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { patterns, type JerseyItem } from "@/data/catalog";

const empty: JerseyItem = { id: "", name: "", base: "#8e1c2e", accent: "#0d0d0f", ink: "#f4f0e8", pattern: "stripe", number: "10", note: "", image: "" };
const fieldStyle = { display: "block", width: "100%", padding: "11px", margin: "6px 0 14px", border: "1px solid #d1ccc3", background: "#fff", color: "#101012" };

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const [items, setItems] = useState<JerseyItem[]>([]);
  const [form, setForm] = useState<JerseyItem>(empty);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from("catalog").select("id,name,base,accent,ink,pattern,number,note,image").order("sort_order", { ascending: true });
    if (error) setMessage(error.message);
    else setItems((data ?? []) as JerseyItem[]);
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (!active) return;
      setUser(data.user?.email ?? null);
      if (data.user) void load();
    });
    return () => { active = false; };
  }, [load]);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage("");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMessage("Login gagal. Periksa email dan password.");
    else { setUser(data.user.email ?? email); await load(); }
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut({ scope: "local" });
    setUser(null); setItems([]); setForm(empty); setMessage("");
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage("");
    const payload = { ...form, id: form.id.trim(), name: form.name.trim(), note: form.note.trim(), image: form.image.trim() };
    const query = editing
      ? supabase.from("catalog").update(payload).eq("id", payload.id)
      : supabase.from("catalog").insert({ ...payload, sort_order: items.length });
    const { error } = await query;
    setBusy(false);
    if (error) { setMessage(`Gagal simpan: ${error.message}`); return; }
    setMessage("Desain tersimpan."); setForm(empty); setEditing(false); await load();
  }

  async function remove(item: JerseyItem) {
    if (!supabase || !window.confirm(`Hapus ${item.name}?`)) return;
    const { error } = await supabase.from("catalog").delete().eq("id", item.id);
    if (error) setMessage(`Gagal hapus: ${error.message}`);
    else { if (form.id === item.id) { setForm(empty); setEditing(false); } setMessage("Desain dihapus."); await load(); }
  }

  async function upload(file?: File) {
    if (!supabase || !file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) { setMessage("Pilih gambar JPG, PNG, atau WebP maksimal 5 MB."); return; }
    setBusy(true); setMessage("");
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("catalog").upload(path, file, { upsert: false, contentType: file.type });
    setBusy(false);
    if (error) { setMessage(`Upload gagal: ${error.message}`); return; }
    const { data } = supabase.storage.from("catalog").getPublicUrl(path);
    setForm((f) => ({ ...f, image: data.publicUrl })); setMessage("Gambar diunggah. Simpan desain untuk menerapkan.");
  }

  if (!supabase) return <main className="section"><h1>Admin belum dikonfigurasi</h1><p>Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local atau Vercel.</p></main>;
  if (user === undefined) return <main className="section">Memeriksa sesi…</main>;
  if (!user) return <main className="section" style={{ maxWidth: 560 }}>
    <p className="eyebrow">MR SPORT / ADMIN</p><h1 style={{ fontSize: 48 }}>Masuk dashboard</h1>
    <form onSubmit={signIn} style={{ marginTop: 30 }}>
      <label>Email<input required type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} style={fieldStyle} /></label>
      <label>Password<input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} style={fieldStyle} /></label>
      <button className="button primary" disabled={busy}>{busy ? "Memproses…" : "Masuk"}</button>
      <p role="status">{message}</p>
    </form>
  </main>;

  return <main className="section" style={{ maxWidth: 1100, margin: "auto" }}>
    <header style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "center", marginBottom: 35 }}><div><p className="eyebrow">MR SPORT / ADMIN</p><h1 style={{ fontSize: 48 }}>Katalog desain</h1><p>Login: {user}</p></div><button className="button dark" onClick={signOut}>Keluar</button></header>
    <p role="status">{message}</p>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 35, alignItems: "start" }}>
      <form onSubmit={save} style={{ background: "#e7e0d6", padding: 24 }}>
        <h2 style={{ fontSize: 30, marginBottom: 20 }}>{editing ? "Edit desain" : "Tambah desain"}</h2>
        <label>ID unik<input required disabled={editing} pattern="[a-zA-Z0-9_-]+" title="Pakai huruf, angka, - atau _" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} style={fieldStyle} /></label>
        <label>Nama<input required maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={fieldStyle} /></label>
        <label>Warna dasar<input required type="color" value={form.base} onChange={(e) => setForm({ ...form, base: e.target.value })} style={fieldStyle} /></label>
        <label>Warna aksen<input required type="color" value={form.accent} onChange={(e) => setForm({ ...form, accent: e.target.value })} style={fieldStyle} /></label>
        <label>Warna teks<input required type="color" value={form.ink} onChange={(e) => setForm({ ...form, ink: e.target.value })} style={fieldStyle} /></label>
        <label>Pattern<select value={form.pattern} onChange={(e) => setForm({ ...form, pattern: e.target.value as JerseyItem["pattern"] })} style={fieldStyle}>{patterns.map((p) => <option key={p}>{p}</option>)}</select></label>
        <label>Nomor jersey<input required maxLength={4} value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} style={fieldStyle} /></label>
        <label>Catatan<textarea required maxLength={500} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} style={fieldStyle} /></label>
        <label>Upload gambar (JPG/PNG/WebP, maks 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => void upload(e.target.files?.[0])} style={fieldStyle} /></label>
        <label>URL gambar<input required type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} style={fieldStyle} /></label>
        <button className="button primary" disabled={busy}>{busy ? "Memproses…" : editing ? "Simpan perubahan" : "Tambah desain"}</button>{" "}
        {editing && <button type="button" className="button dark" onClick={() => { setForm(empty); setEditing(false); }}>Batal</button>}
      </form>
      <section><h2 style={{ fontSize: 30, marginBottom: 18 }}>Desain tersimpan ({items.length})</h2>
        {items.length === 0 && <p>Belum ada baris katalog di Supabase. Jalankan SQL setup.</p>}
        {items.map((item, i) => <article key={item.id} style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 0", borderTop: "1px solid #d1ccc3" }}>
          <div style={{ position: "relative", width: 72, height: 84, flexShrink: 0, background: "#fff" }}>{item.image && <Image src={item.image} alt="" fill sizes="72px" style={{ objectFit: "contain" }} unoptimized />}</div>
          <div style={{ minWidth: 0, flex: 1 }}><b>{String(i + 1).padStart(2, "0")} — {item.name}</b><small style={{ display: "block", color: "#77736e", overflowWrap: "anywhere" }}>{item.id}</small>
            <button type="button" onClick={() => { setForm(item); setEditing(true); setMessage(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>{" "}<button type="button" onClick={() => void remove(item)}>Hapus</button>
          </div>
        </article>)}
      </section>
    </div>
  </main>;
}
