import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CatalogExplorer from "@/components/CatalogExplorer";
import { getCatalog } from "@/lib/catalog";
import { getContent, contentText } from "@/lib/content";

export const metadata: Metadata = {
  title: "Katalog Contoh Desain Jersey Custom",
  description: "Lihat katalog contoh desain jersey custom MR Sport Apparel. Semua desain bisa diubah warna, logo, nama, dan nomor.",
  alternates: { canonical: "/katalog" },
  openGraph: { title: "Katalog Contoh Desain Jersey Custom — MR Sport Apparel", description: "Contoh desain jersey custom Jogja. Pilih, sesuaikan, pesan lewat WhatsApp." },
};

export default async function KatalogPage() {
  const [catalog, c] = await Promise.all([getCatalog(), getContent()]);
  return (
    <main>
      <PageHero kicker="Katalog" title="Pilih contoh," accent="jadikan milik tim." text={`${catalog.length} contoh desain siap diubah total: warna, logo, nama, dan nomor, sampai terasa benar-benar punya kamu. Klik desain buat lihat detail, atau langsung chat.`} showCatalogLink={false} />
      <section className="section">
        <CatalogExplorer catalog={catalog} whatsapp={contentText(c, "site.whatsapp")} />
        <p className="fine-print" style={{ marginTop: 30 }}>Semua desain adalah milik MR Sport Apparel. Tidak memakai logo klub atau brand lain. Contoh desain bisa disesuaikan warna, logo, nama, dan nomor sesuai kebutuhan tim.</p>
      </section>
    </main>
  );
}
