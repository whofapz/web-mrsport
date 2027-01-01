import Image from "next/image";
import { getContent, contentText } from "@/lib/content";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default async function Hero() {
  const c = await getContent();
  const wa = waLink(c, "Halo MR Sport, saya ingin konsultasi jersey custom.");

  return (
    <section className="hero" id="top">
      <Image
        className="hero-bg"
        src={contentText(c, "image.hero")}
        alt="Tim memakai jersey custom MR Sport Apparel"
        fill
        priority
        sizes="100vw"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">{contentText(c, "home.hero.kicker")}</p>
        <h1>{contentText(c, "home.hero.title")}<br /><em>{contentText(c, "home.hero.titleAccent")}</em></h1>
        <p className="lead">{contentText(c, "home.hero.lead")}</p>
        <div className="actions">
          <a className="button primary" href={wa}>{contentText(c, "home.hero.cta")} <b><WhatsAppIcon /></b></a>
          <a className="button ghost" href="#koleksi">{contentText(c, "home.hero.secondary")} <b>↓</b></a>
        </div>
        <div className="proof">
          <span><b>10</b><small>hari jadi</small></span>
          <span><b>100%</b><small>desain custom</small></span>
        </div>
      </div>
    </section>
  );
}
