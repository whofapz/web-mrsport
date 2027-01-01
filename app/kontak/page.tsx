import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { getContent, contentText } from "@/lib/content";
import { waLink } from "@/lib/wa";

export const metadata: Metadata = { title: "Kontak & Lokasi", description: "Hubungi MR Sport Apparel untuk jersey custom. Datang langsung ke workshop di Segoroyoso, Bantul, atau chat WhatsApp." };

export default async function KontakPage() {
  const c = await getContent();
  const t = (key: string) => contentText(c, key);
  const instagramHandle = t("site.instagram").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "");
  const threadsHandle = t("site.threads").replace(/^https?:\/\/(www\.)?threads\.net\//, "").replace(/\/$/, "");
  return <main><PageHero kicker={t("kontak.kicker")} title={t("kontak.title")} accent={t("kontak.titleAccent")} text={t("kontak.text")} showCatalogLink={false} /><section className="section contact-layout"><div className="contact-info"><p className="eyebrow">MR Sport Apparel</p><h2>{t("kontak.heading")}<br /><em>{t("kontak.headingAccent")}</em></h2><div className="contact-list"><div><b>Alamat</b><p>{t("site.address")}</p></div><div><b>Jam operasional</b><p>{t("site.hours")}</p></div><div><b>Online</b><p><a href={t("site.instagram")}>Instagram @{instagramHandle}</a><br /><a href={t("site.threads")}>Threads @{threadsHandle}</a></p></div></div><a className="button primary" href={waLink(c, "Halo MR Sport, saya ingin datang / konsultasi jersey custom.")}>{t("kontak.button")} <b><WhatsAppIcon /></b></a></div><div className="map-frame"><iframe title="Lokasi MR Sport Apparel di Kloron, Segoroyoso" src={t("site.mapsEmbedUrl")} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a className="button dark map-directions" href={t("site.mapsUrl")} target="_blank" rel="noreferrer">Petunjuk arah <b>↗</b></a></div></section></main>;
}
