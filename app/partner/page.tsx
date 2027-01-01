import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { getContent } from "@/lib/content";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export const metadata: Metadata = { title: "Partner Jersey Jogja", description: "Program kemitraan MR Sport Apparel untuk reseller, EO event, sekolah, dan tim di Yogyakarta." };
const perks = [
  ["Harga reseller", "Skema harga khusus untuk pesanan rutin dan volume besar."],
  ["Desain dibantu", "Tim desain membantu menyiapkan mockup untuk klien kamu."],
  ["Produksi terjadwal", "Antrean produksi yang jelas agar deadline event tetap aman."],
  ["Materi promosi", "Katalog dan foto produk siap pakai untuk kebutuhan jualan."],
];

export default async function PartnerPage() {
  const wa = waLink(await getContent(), "Halo MR Sport, saya mau tanya program reseller/partner.");
  return (
    <main>
      <PageHero kicker="Partner & klien" title="Kerja bareng," accent="tumbuh bareng." text="Terbuka untuk reseller, EO, sekolah, instansi, dan tim yang butuh partner produksi konsisten. Bukan cuma supplier, tapi partner yang paham deadline kamu sama pentingnya dengan kualitas." />
      <section className="section">
        <div className="card-grid">{perks.map(([title, text], i) => <article className="info-card" key={title}><span className="num">0{i + 1}</span><b>{title}</b><p>{text}</p></article>)}</div>
        <div style={{ marginTop: 50 }}><a className="button primary" href={wa}>Ajukan kerja sama <b><WhatsAppIcon /></b></a></div>
      </section>
    </main>
  );
}
