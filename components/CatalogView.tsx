"use client";

import CatalogExplorer from "@/components/CatalogExplorer";
import { useDraft } from "@/lib/draft";
import { contentText } from "@/lib/content-schema";
import type { JerseyItem } from "@/data/catalog";

export default function CatalogView({ catalog, content }: { catalog: JerseyItem[]; content: Record<string, string> }) {
  const { values, catalog: draftCatalog } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const items = draftCatalog ?? catalog;
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">Katalog</p>
        <h1>Pilih contoh, <em>jadikan milik tim.</em></h1>
        <p>{items.length} contoh desain siap diubah total: warna, logo, nama, dan nomor, sampai terasa benar-benar punya kamu. Klik desain buat lihat detail, atau langsung chat.</p>
      </section>
      <section className="section">
        <CatalogExplorer catalog={items} whatsapp={contentText(c, "site.whatsapp")} />
        <p className="fine-print" style={{ marginTop: 30 }}>Semua desain adalah milik MR Sport Apparel. Tidak memakai logo klub atau brand lain. Contoh desain bisa disesuaikan warna, logo, nama, dan nomor sesuai kebutuhan tim.</p>
      </section>
    </main>
  );
}
