"use client";

import CatalogExplorer from "@/components/CatalogExplorer";
import { useDraft } from "@/lib/draft";
import { contentText } from "@/lib/content-schema";
import type { JerseyItem } from "@/data/catalog";

export default function CatalogView({ catalog, content }: { catalog: JerseyItem[]; content: Record<string, string> }) {
  const { values, catalog: draftCatalog } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const items = draftCatalog ?? catalog;
  const t = (key: string) => contentText(c, key);
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">{t("katalog.hero.kicker")}</p>
        <h1>{t("katalog.hero.title")} <em>{t("katalog.hero.titleAccent")}</em></h1>
        <p>{t("katalog.hero.text").replace("{n}", String(items.length))}</p>
      </section>
      <section className="section">
        <CatalogExplorer catalog={items} whatsapp={contentText(c, "site.whatsapp")} />
        <p className="fine-print" style={{ marginTop: 30 }}>{t("katalog.fineprint")}</p>
      </section>
    </main>
  );
}
