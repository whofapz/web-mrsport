import Image from "next/image";
import { whatsappUrl } from "@/config/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function Hero() {
  const wa = whatsappUrl("Halo MR Sport, saya ingin konsultasi jersey custom.");

  return (
    <section className="hero" id="top">
      <Image
        className="hero-bg"
        src="/images/background/b0cfe027-01ad-449b-9b9a-67bcd6f50c6e.jpeg"
        alt="Tim memakai jersey custom MR Sport Apparel"
        fill
        priority
        sizes="100vw"
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">MR Sport Apparel · Segoroyoso, Bantul</p>
        <h1>Jersey yang bikin<br /><em>tim kamu disegani.</em></h1>
        <p className="lead">Jersey custom. Bukan cuma seragam, ini identitas yang kamu pakai saat beraktivitas bersama tim. Desain bebas, bahan solid, jadi dalam <strong>10 hari.</strong></p>
        <div className="actions">
          <a className="button primary" href={wa}>Mulai konsultasi <b><WhatsAppIcon /></b></a>
          <a className="button ghost" href="#koleksi">Lihat koleksi <b>↓</b></a>
        </div>
        <div className="proof">
          <span><b>10</b><small>hari jadi</small></span>
          <span><b>100%</b><small>desain custom</small></span>
        </div>
      </div>
    </section>
  );
}
