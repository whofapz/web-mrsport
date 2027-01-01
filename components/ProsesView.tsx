"use client";

import { useDraft } from "@/lib/draft";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function ProsesView({ content }: { content: Record<string, string> }) {
  const { values } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const t = (key: string) => contentText(c, key);
  const wa = waLink(c, "Halo MR Sport, saya mau mulai pesan jersey. Deadline kebutuhan: ");
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">{t("proses.hero.kicker")}</p>
        <h1>{t("proses.hero.title")} <em>{t("proses.hero.titleAccent")}</em></h1>
        <p>{t("proses.hero.text")}</p>
      </section>
      <section className="section">
        <div className="card-grid" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>
          {[1, 2, 3, 4, 5, 6, 7].map((n, i) => (
            <article className="info-card" key={n}>
              <span className="num">LANGKAH 0{i + 1}</span>
              <b>{t(`proses.step${n}.title`)}</b>
              <p>{t(`proses.step${n}.text`)}</p>
            </article>
          ))}
        </div>
        <p className="fine-print" style={{ marginTop: 25 }}>{t("proses.note")}</p>
        <div style={{ marginTop: 50 }}><a className="button primary" href={wa}>{t("proses.button")} <b><WhatsAppIcon /></b></a></div>
      </section>
    </main>
  );
}
