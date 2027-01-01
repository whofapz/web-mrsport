"use client";

import { useDraft } from "@/lib/draft";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function ContactView({ content }: { content: Record<string, string> }) {
  const { values } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const t = (key: string) => contentText(c, key);
  const instagramHandle = t("site.instagram").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "");
  const threadsHandle = t("site.threads").replace(/^https?:\/\/(www\.)?threads\.net\//, "").replace(/\/$/, "");
  return <main><section className="page-hero"><p className="eyebrow">{t("kontak.kicker")}</p><h1>{t("kontak.title")} <em>{t("kontak.titleAccent")}</em></h1><p>{t("kontak.text")}</p><div className="actions" style={{ marginTop: 28 }}><a className="button primary" href={waLink(c, "Halo MR Sport, saya ingin konsultasi jersey custom.")}>Mulai konsultasi <b><WhatsAppIcon /></b></a></div></section><section className="section contact-layout"><div className="contact-info"><p className="eyebrow">MR Sport Apparel</p><h2>{t("kontak.heading")}<br /><em>{t("kontak.headingAccent")}</em></h2><div className="contact-list"><div><b>Alamat</b><p>{t("site.address")}</p></div><div><b>Jam operasional</b><p>{t("site.hours")}</p></div><div><b>Online</b><p><a href={t("site.instagram")}>Instagram @{instagramHandle}</a><br /><a href={t("site.threads")}>Threads @{threadsHandle}</a></p></div></div><a className="button primary" href={waLink(c, "Halo MR Sport, saya ingin datang / konsultasi jersey custom.")}>{t("kontak.button")} <b><WhatsAppIcon /></b></a></div><div className="map-frame"><iframe title="Lokasi MR Sport Apparel di Kloron, Segoroyoso" src={t("site.mapsEmbedUrl")} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a className="button dark map-directions" href={t("site.mapsUrl")} target="_blank" rel="noreferrer">Petunjuk arah <b>↗</b></a></div></section></main>;
}
