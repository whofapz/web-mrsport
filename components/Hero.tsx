"use client";

import Image from "next/image";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";

export default function Hero({ content }: { content: Record<string, string> }) {
  const t = (key: string) => contentText(content, key);
  const wa = waLink(content, "Halo MR Sport, saya ingin konsultasi jersey custom.");
  return (
    <section className="hero" id="top">
      <Image className="hero-bg" src={t("image.hero")} alt="Tim memakai jersey custom MR Sport Apparel" fill priority sizes="100vw" unoptimized />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">{t("home.hero.kicker")}</p>
        <h1>{t("home.hero.title")}<br /><em>{t("home.hero.titleAccent")}</em></h1>
        <p className="lead">{t("home.hero.lead")}</p>
        <div className="actions">
          <a className="button primary" href={wa}>{t("home.hero.cta")} <b><WhatsAppIcon /></b></a>
          <a className="button ghost" href="#koleksi">{t("home.hero.secondary")} <b>→</b></a>
        </div>
        <div className="proof"><span><b>10</b><small>hari jadi</small></span><span><b>100%</b><small>desain custom</small></span></div>
      </div>
    </section>
  );
}
