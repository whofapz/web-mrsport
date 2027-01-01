"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { patterns, type JerseyItem } from "@/data/catalog";
import { contentDefaults, homeFields, contactFields, imageFields, type ContentField } from "@/lib/content-schema";

const empty: JerseyItem = { id: "", name: "", base: "#8e1c2e", accent: "#0d0d0f", ink: "#f4f0e8", pattern: "stripe", number: "10", note: "", image: "" };
const fieldStyle = { display: "block", width: "100%", padding: "11px", margin: "6px 0 14px", border: "1px solid #d1ccc3", background: "#fff", color: "#101012" };
const tabs = [
  { id: "katalog", label: "Katalog" },
  { id: "beranda", label: "Beranda" },
  { id: "kontak", label: "Kontak" },
  { id: "gambar", label: "Gambar" },
] as const;
type TabId = (typeof tabs)[number]["id"];

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const [items, setItems] = useState<JerseyItem[]>([]);
  const [form, setForm] = useState<JerseyItem>(empty);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [tab, setTab] = useState<TabId>("katalog");
  const [values, setValues] = useState<Record<string, string>>(contentDefaults);
  const [previewPage, setPreviewPage] = useState<"beranda" | "kontak" | "katalog">("beranda");
  const [previewWidth, setPreviewWidth] = useState<"desktop" | "mobile">("desktop");
  const previewRef = useRef<HTMLIFrameElement>(null);
  const draftCatalog = useMemo(() => {
    if (!form.id || (!editing && !form.name && !form.image)) return items;
    return items.some((item) => item.id === form.id) ? items.map((item) => (item.id === form.id ? form : item)) : [...items, form];
  }, [items, editing, form]);
  const draft = useMemo(() => ({ values, catalog: draftCatalog, page: previewPage }), [values, draftCatalog, previewPage]);

  const sendDraft = useCallback(() => {
    previewRef.current?.contentWindow?.postMessage({ type: "mrsport-preview", draft }, window.location.origin);
  }, [draft]);

  useEffect(() => { sendDraft(); }, [sendDraft, previewPage]);

  const load = useCallback(async () => {
    if (!supabase) return;
    const [catalogRes, contentRes] = await Promise.all([
      supabase.from("catalog").select("id,name,base,accent,ink,pattern,number,note,image").order("sort_order", { ascending: true }),
      supabase.from("content").select("key,value"),
    ]);
    if (catalogRes.error) setMessage(catalogRes.error.message);
    else setItems((catalogRes.data ?? []) as JerseyItem[]);
    if (contentRes.data) {
      const rows = Object.fromEntries(contentRes.data.map((row) => [row.key, row.value ?? ""]));
      setValues({ ...contentDefaults, ...rows });
    } else if (contentRes.error) setMessage(contentRes.error.message);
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

  // Setelah simpan, hapus cache halaman publik supaya perubahan langsung tampil.
  async function bustCache() {
    if (!supabase) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    await fetch("/api/revalidate", { method: "POST", headers: { Authorization: `Bearer ${session.access_token}` } }).catch(() => {});
  }

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage("");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMessage("Login gagal. Periksa email dan password.");
    else { setUser(data.user?.email ?? email); await load(); }
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut({ scope: "local" });
    setUser(null); setItems([]); setForm(empty); setValues(contentDefaults); setMessage("");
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
    setMessage("Desain tersimpan."); setForm(empty); setEditing(false); await load(); await bustCache();
  }

  async function remove(item: JerseyItem) {
    if (!supabase || !window.confirm(`Hapus ${item.name}?`)) return;
    const { error } = await supabase.from("catalog").delete().eq("id", item.id);
    if (error) setMessage(`Gagal hapus: ${error.message}`);
    else { if (form.id === item.id) { setForm(empty); setEditing(false); } setMessage("Desain dihapus."); await load(); await bustCache(); }
  }

  async function upload(file?: File) {
    if (!supabase || !file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) { setMessage("Pilih gambar JPG, PNG, atau WebP maksimal 5 MB."); return; }
    setBusy(true); setMessage("");
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `katalog/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("catalog").upload(path, file, { upsert: false, contentType: file.type });
    setBusy(false);
    if (error) { setMessage(`Upload gagal: ${error.message}`); return; }
    const { data } = supabase.storage.from("catalog").getPublicUrl(path);
    setForm((f) => ({ ...f, image: data.publicUrl })); setMessage("Gambar diunggah. Simpan desain untuk menerapkan.");
  }

  async function uploadContent(key: string, file?: File) {
    if (!supabase || !file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 5 * 1024 * 1024) { setMessage("Pilih gambar JPG, PNG, atau WebP maksimal 5 MB."); return; }
    setBusy(true); setMessage("");
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `konten/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("catalog").upload(path, file, { upsert: false, contentType: file.type });
    setBusy(false);
    if (error) { setMessage(`Upload gagal: ${error.message}`); return; }
    const { data } = supabase.storage.from("catalog").getPublicUrl(path);
    setValues((v) => ({ ...v, [key]: data.publicUrl })); setMessage(`Gambar ${key} diunggah. Klik Simpan untuk menerapkan.`);
  }

  async function saveContent(fields: ContentField[]) {
    if (!supabase) return;
    const db = supabase;
    setBusy(true); setMessage("");
    const ops = fields.map(async (f) => {
      const value = (values[f.key] ?? "").trim();
      if (f.key === "site.whatsapp" && value) {
        const digits = value.replace(/[^0-9]/g, "");
        setValues((v) => ({ ...v, "site.whatsapp": digits }));
        if (digits !== value) return db.from("content").upsert({ key: f.key, value: digits });
      }
      if (!value || value === contentDefaults[f.key]) return db.from("content").delete().eq("key", f.key);
      return db.from("content").upsert({ key: f.key, value });
    });
    const results = await Promise.all(ops);
    const failed = results.find((r) => r.error);
    setBusy(false);
    if (failed?.error) { setMessage(`Gagal simpan: ${failed.error.message}`); return; }
    setMessage("Perubahan tersimpan dan langsung tampil di halaman publik.");
    await load(); await bustCache();
  }

  const contentTab = (fields: ContentField[], withUpload = false) => (
    <form onSubmit={(e) => { e.preventDefault(); void saveContent(fields); }} style={{ background: "#e7e0d6", padding: 24, marginBottom: 30 }}>
      {fields.map((f) => (
        <label key={f.key} style={{ display: "block" }}>
          {f.label}
          {f.type === "textarea" ? (
            <textarea rows={3} maxLength={2000} value={values[f.key] ?? ""} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} style={fieldStyle} />
          ) : (
            <input maxLength={1000} value={values[f.key] ?? ""} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} style={fieldStyle} />
          )}
        </label>
      ))}
      {withUpload && fields.map((f) => (
        <label key={`upload-${f.key}`} style={{ display: "block" }}>
          Upload {f.label}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => void uploadContent(f.key, e.target.files?.[0])} style={fieldStyle} />
          <small style={{ display: "block", color: "#77736e", marginBottom: 12, overflowWrap: "anywhere" }}>URL sekarang: {values[f.key]}</small>
        </label>
      ))}
      <button className="button primary" disabled={busy}>{busy ? "Menyimpan…" : "Simpan"}</button>
    </form>
  );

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

  const previewPanel = (
    <aside style={{ position: "sticky", top: 20 }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "center" }}>
        <button type="button" className="button" style={{ background: previewWidth === "desktop" ? "var(--ink)" : "#fff", color: previewWidth === "desktop" ? "#fff" : "var(--ink)" }} onClick={() => setPreviewWidth("desktop")}>Desktop</button>
        <button type="button" className="button" style={{ background: previewWidth === "mobile" ? "var(--ink)" : "#fff", color: previewWidth === "mobile" ? "#fff" : "var(--ink)" }} onClick={() => setPreviewWidth("mobile")}>Mobile</button>
        <a className="button dark" href={`/preview?page=${previewPage}`} target="_blank" rel="noreferrer">Buka tab baru ↗</a>
      </div>
      <iframe
        ref={previewRef}
        key={previewPage}
        src={`/preview?page=${previewPage}`}
        title="Preview halaman"
        onLoad={sendDraft}
        style={{ display: "block", width: previewWidth === "mobile" ? 390 : "100%", height: "80vh", border: "1px solid #d1ccc3", background: "#fff", margin: previewWidth === "mobile" ? "0 auto" : undefined }}
      />
    </aside>
  );

  return <main className="section" style={{ maxWidth: 1600, margin: "auto" }}>
    <header style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "center", marginBottom: 35 }}><div><p className="eyebrow">MR SPORT / ADMIN</p><h1 style={{ fontSize: 48 }}>Dashboard</h1><p>Login: {user}</p></div><button className="button dark" onClick={signOut}>Keluar</button></header>
    <p role="status">{message}</p>
    <nav style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 30 }}>
      {tabs.map((tItem) => <button key={tItem.id} type="button" className="button" style={{ background: tab === tItem.id ? "var(--ink)" : "#fff", color: tab === tItem.id ? "#fff" : "var(--ink)" }} onClick={() => { setTab(tItem.id); setPreviewPage(tItem.id === "kontak" ? "kontak" : tItem.id === "katalog" ? "katalog" : "beranda"); }}>{tItem.label}</button>)}
    </nav>

    <div style={{ display: "grid", gridTemplateColumns: "minmax(340px, 1fr) minmax(0, 1.2fr)", gap: 30, alignItems: "start" }}>
    <div>
    {tab === "katalog" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 35, alignItems: "start" }}>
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
    </div>}

    {tab === "beranda" && contentTab(homeFields)}
    {tab === "kontak" && contentTab(contactFields)}
    {tab === "gambar" && contentTab(imageFields, true)}
    </div>
    {previewPanel}
    </div>
  </main>;
}
