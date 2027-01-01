"use client";

import { useDraft } from "@/lib/draft";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function PrintingView({ content }: { content: Record<string, string> }) {
  const { values } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const t = (key: string) => contentText(c, key);
  const wa = waLink(c, "Halo MR Sport, saya mau konsultasi bahan dan printing jersey.");
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">{t("printing.hero.kicker")}</p>
        <h1>{t("printing.hero.title")} <em>{t("printing.hero.titleAccent")}</em></h1>
        <p>{t("printing.hero.text")}</p>
      </section>
      <section className="section">
        <div className="card-grid">
          {[1, 2, 3].map((n, i) => (
            <article className="info-card" key={n}>
              <span className="num">0{i + 1}</span>
              <b>{t(`printing.method${n}.title`)}</b>
              <p>{t(`printing.method${n}.text`)}</p>
            </article>
          ))}
        </div>
        <div className="prose" style={{ marginTop: 80 }}>
          <h2>{t("printing.bahan.title")}</h2>
          <p>{t("printing.bahan.copy")}</p>
          <a className="button primary" href={wa}>{t("printing.button")} <b><WhatsAppIcon /></b></a>
        </div>
      </section>
    </main>
  );
}
