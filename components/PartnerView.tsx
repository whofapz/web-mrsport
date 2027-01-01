"use client";

import { useDraft } from "@/lib/draft";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function PartnerView({ content }: { content: Record<string, string> }) {
  const { values } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const t = (key: string) => contentText(c, key);
  const wa = waLink(c, "Halo MR Sport, saya mau tanya program reseller/partner.");
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">{t("partner.hero.kicker")}</p>
        <h1>{t("partner.hero.title")} <em>{t("partner.hero.titleAccent")}</em></h1>
        <p>{t("partner.hero.text")}</p>
      </section>
      <section className="section">
        <div className="card-grid">
          {[1, 2, 3, 4].map((n, i) => (
            <article className="info-card" key={n}>
              <span className="num">0{i + 1}</span>
              <b>{t(`partner.perk${n}.title`)}</b>
              <p>{t(`partner.perk${n}.text`)}</p>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 50 }}><a className="button primary" href={wa}>{t("partner.button")} <b><WhatsAppIcon /></b></a></div>
      </section>
    </main>
  );
}
