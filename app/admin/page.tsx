"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import type { JerseyItem } from "@/data/catalog";
import { contentDefaults, homeFields, contactFields, printingFields, sewaFields, prosesFields, partnerFields, katalogFields, seoFields, type ContentField } from "@/lib/content-schema";

const empty: JerseyItem = { id: "", name: "", base: "#8e1c2e", accent: "#0d0d0f", ink: "#f4f0e8", pattern: "stripe", number: "10", note: "", image: "" };
const fieldStyle = { display: "block", width: "100%", padding: "11px", margin: "6px 0 14px", border: "1px solid #d1ccc3", background: "#fff", color: "#101012" };
const tabs = [
  { id: "beranda", label: "Beranda" },
  { id: "halaman", label: "Halaman" },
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
  const [tab, setTab] = useState<TabId>("beranda");
  const [values, setValues] = useState<Record<string, string>>(contentDefaults);
  const [savedValues, setSavedValues] = useState<Record<string, string>>(contentDefaults);
  const [previewPage, setPreviewPage] = useState<"beranda" | "kontak" | "katalog" | "printing" | "sewa" | "proses" | "partner">("beranda");
  const [pageSection, setPageSection] = useState<"katalog" | "kontak" | "printing" | "sewa" | "proses" | "partner" | "seo">("katalog");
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
      setSavedValues({ ...contentDefaults, ...rows });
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
    setUser(null); setItems([]); setForm(empty); setValues(contentDefaults); setSavedValues(contentDefaults); setMessage("");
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
    setSavedValues(values);
    await load(); await bustCache();
  }

  const resetField = (key: string) => setValues((v) => ({ ...v, [key]: contentDefaults[key] }));
  const resetAll = (fields: ContentField[]) => {
    if (!window.confirm("Kembalikan semua isian di tab ini ke teks bawaan? Klik Simpan untuk menerapkan.")) return;
    setValues((v) => ({ ...v, ...Object.fromEntries(fields.map((f) => [f.key, contentDefaults[f.key]])) }));
  };
  const resetBtn = { marginBottom: 14, padding: "4px 10px", fontSize: 10, border: "1px solid #d1ccc3", background: "#fff", color: "#555" };

  const groupTitle = (f: ContentField) => {
    if (f.key === "image.logo") return "Logo Website";
    if (f.key === "image.hero") return "Hero";
    if (f.key === "image.printing") return "Kenapa MR Sport";
    if (f.key === "image.jahit") return "Proses";
    if (f.key === "image.sewa") return "Foto Sewa";
    if (f.key.startsWith("image.testimoni")) return "Testimoni";
    if (f.key.startsWith("home.hero.")) return "Hero";
    if (f.key.startsWith("home.marquee.")) return "Marquee";
    if (f.key.startsWith("home.collection.")) return "Koleksi";
    if (f.key.startsWith("home.manifesto.")) return "Manifesto";
    if (f.key.startsWith("home.why.")) return "Kenapa MR Sport";
    if (f.key.startsWith("home.proses.")) return "Proses";
    if (f.key.startsWith("home.offer.")) return "Penawaran";
    if (f.key.startsWith("home.social.")) return "Testimoni";
    if (f.key.startsWith("home.faq")) return "FAQ";
    if (f.key.startsWith("home.cta.")) return "CTA Penutup";
    if (f.key.startsWith("kontak.")) return "Halaman Kontak";
    if (f.key.startsWith("site.footer.")) return "Footer";
    if (f.key.startsWith("site.nav.")) return "Menu Navigasi";
    if (f.key.startsWith("site.")) return "Info Kontak & Sosmed";
    if (f.key.startsWith("printing.hero.")) return "Hero";
    if (f.key.startsWith("printing.method")) return "Metode Printing";
    if (f.key.startsWith("printing.bahan.")) return "Bahan";
    if (f.key === "printing.button") return "Tombol";
    if (f.key.startsWith("sewa.hero.")) return "Hero";
    if (f.key.startsWith("sewa.terms.")) return "Syarat & Ketentuan";
    if (f.key === "sewa.button") return "Tombol";
    if (f.key.startsWith("proses.hero.")) return "Hero";
    if (f.key.startsWith("proses.step")) return "Langkah Produksi";
    if (f.key === "proses.note") return "Catatan";
    if (f.key === "proses.button") return "Tombol";
    if (f.key.startsWith("partner.hero.")) return "Hero";
    if (f.key.startsWith("partner.perk")) return "Keuntungan";
    if (f.key === "partner.button") return "Tombol";
    if (f.key.startsWith("katalog.")) return "Halaman Katalog";
    if (f.key.startsWith("seo.home.")) return "SEO Beranda";
    if (f.key.startsWith("seo.katalog.")) return "SEO Katalog";
    if (f.key.startsWith("seo.kontak.")) return "SEO Kontak";
    if (f.key.startsWith("seo.printing.")) return "SEO Printing";
    if (f.key.startsWith("seo.sewa.")) return "SEO Sewa";
    if (f.key.startsWith("seo.proses.")) return "SEO Proses";
    if (f.key.startsWith("seo.partner.")) return "SEO Partner";
    return "Lainnya";
  };

  const contentTab = (fields: ContentField[]) => {
    const grouped = fields.reduce<[string, ContentField[]][]>((acc, f) => {
      const title = groupTitle(f);
      const found = acc.find(([t]) => t === title);
      if (found) found[1].push(f);
      else acc.push([title, [f]]);
      return acc;
    }, []);
    const dirty = fields.some((f) => (values[f.key] ?? "") !== (savedValues[f.key] ?? ""));
    return (
      <form onSubmit={(e) => { e.preventDefault(); void saveContent(fields); }} style={{ marginBottom: 30 }}>
        {grouped.map(([title, group]) => (
          <details key={title} style={{ background: "#e7e0d6", border: "1px solid #d1ccc3", padding: "12px 16px", marginBottom: 10 }}>
            <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: 13 }}>{title} <small style={{ color: "#77736e" }}>({group.length})</small></summary>
            <div style={{ paddingTop: 12 }}>
              {group.map((f) => (
                <div key={f.key}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "center" }}>
                    <span>{f.label}</span>
                    <button type="button" onClick={() => resetField(f.key)} style={resetBtn}>Reset</button>
                  </div>
                  {f.type === "textarea" ? (
                    <textarea rows={3} maxLength={2000} value={values[f.key] ?? ""} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} style={fieldStyle} />
                  ) : (
                    <input maxLength={1000} value={values[f.key] ?? ""} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} style={fieldStyle} />
                  )}
                  {f.key.startsWith("image.") && (
                    <>
                      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => void uploadContent(f.key, e.target.files?.[0])} style={fieldStyle} />
                      <small style={{ display: "block", color: "#77736e", marginBottom: 12, overflowWrap: "anywhere" }}>URL sekarang: {values[f.key]}</small>
                    </>
                  )}
                </div>
              ))}
            </div>
          </details>
        ))}
        <div style={{ position: "sticky", bottom: 0, display: "flex", gap: 10, alignItems: "center", background: "#e7e0d6", borderTop: "1px solid #d1ccc3", padding: "14px 16px" }}>
          <button className="button primary" disabled={busy}>{busy ? "Menyimpan…" : "Simpan"}</button>
          <button type="button" className="button" onClick={() => resetAll(fields)}>Reset semua</button>
          <small style={{ color: dirty ? "#c04a5b" : "#77736e", fontWeight: 700 }}>{dirty ? "Ada perubahan belum disimpan" : "Tidak ada perubahan"}</small>
        </div>
      </form>
    );
  };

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
      {tabs.map((tItem) => <button key={tItem.id} type="button" className="button" style={{ background: tab === tItem.id ? "var(--ink)" : "#fff", color: tab === tItem.id ? "#fff" : "var(--ink)" }} onClick={() => { setTab(tItem.id); setPreviewPage(tItem.id === "halaman" && pageSection !== "seo" ? pageSection : "beranda"); }}>{tItem.label}</button>)}
    </nav>

    <div style={{ display: "grid", gridTemplateColumns: "minmax(340px, 1fr) minmax(0, 1.2fr)", gap: 30, alignItems: "start" }}>
    <div>
    {tab === "beranda" && contentTab(homeFields)}
    {tab === "halaman" && <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {(["katalog", "kontak", "printing", "sewa", "proses", "partner", "seo"] as const).map((section) => (
          <button key={section} type="button" className="button" style={{ background: pageSection === section ? "var(--ink)" : "#fff", color: pageSection === section ? "#fff" : "var(--ink)" }} onClick={() => { setPageSection(section); if (section !== "seo") setPreviewPage(section); }}>{section === "katalog" ? "Katalog" : section === "kontak" ? "Kontak" : section === "printing" ? "Printing" : section === "sewa" ? "Sewa Jersey" : section === "proses" ? "Proses" : section === "partner" ? "Partner" : "SEO"}</button>
        ))}
      </div>
      {pageSection === "katalog" && <>
      <h2 style={{ fontSize: 30, margin: "0 0 18px" }}>Teks halaman katalog</h2>
      {contentTab(katalogFields)}
      <h2 style={{ fontSize: 30, margin: "32px 0 18px" }}>Desain</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 35, alignItems: "start" }}>
        <form onSubmit={save} style={{ background: "#e7e0d6", padding: 24 }}>
          <h2 style={{ fontSize: 30, marginBottom: 20 }}>{editing ? "Edit desain" : "Tambah desain"}</h2>
          <label>ID unik<input required disabled={editing} pattern="[a-zA-Z0-9_-]+" title="Pakai huruf, angka, - atau _" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} style={fieldStyle} /></label>
          <label>Nama<input required maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={fieldStyle} /></label>
          <label>Upload gambar (JPG/PNG/WebP, maks 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => void upload(e.target.files?.[0])} style={fieldStyle} /></label>
          <button className="button primary" disabled={busy}>{busy ? "Memproses…" : editing ? "Simpan perubahan" : "Tambah desain"}</button>{" "}
          <button type="button" className="button dark" onClick={() => { setForm(empty); setEditing(false); setMessage(""); }}>Reset</button>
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
      </>}
      {pageSection === "kontak" && contentTab(contactFields)}
      {pageSection === "printing" && contentTab(printingFields)}
      {pageSection === "sewa" && contentTab(sewaFields)}
      {pageSection === "proses" && contentTab(prosesFields)}
      {pageSection === "partner" && contentTab(partnerFields)}
      {pageSection === "seo" && contentTab(seoFields)}
    </>}
    </div>
    {previewPanel}
    </div>
  </main>;
}
