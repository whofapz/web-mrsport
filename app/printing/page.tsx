import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { getContent } from "@/lib/content";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export const metadata: Metadata = { title: "Printing Jersey Jogja", description: "Printing sublimasi full print, sablon, dan bordir untuk jersey custom MR Sport Apparel." };
const methods = [
  ["Sublimasi full print", "Warna dan grafis menyatu dengan serat kain. Standar jersey dengan desain penuh."],
  ["Sablon", "Untuk logo sponsor atau tulisan pada area cetak tertentu di jersey."],
  ["Bordir", "Detail yang terlihat premium untuk logo tim, patch, dan apparel pendamping."],
];
export default async function PrintingPage() { const wa = waLink(await getContent(), "Halo MR Sport, saya mau konsultasi bahan dan printing jersey."); return <main><PageHero kicker="Layanan / Printing" title="Detail yang" accent="tidak pudar." text="Pilih teknik yang pas untuk desain dan bahan jersey tim kamu. Admin bantu rekomendasi yang masuk akal." /><section className="section"><div className="card-grid">{methods.map(([title, text], i) => <article className="info-card" key={title}><span className="num">0{i + 1}</span><b>{title}</b><p>{text}</p></article>)}</div><div className="prose" style={{ marginTop: 80 }}><h2>Bahan yang bisa dipilih</h2><p><strong>Dry-fit</strong> untuk aktivitas intens dan cepat kering. <strong>Milano</strong> dengan tekstur sporty yang lebih tebal. <strong>Benzema</strong> untuk rasa ringan dan tampilan premium. Ketiganya nyaman untuk aktivitas tim. Pilihan bahan lain juga tersedia. Hubungi admin untuk melihat opsi dan menentukan bahan yang sesuai dengan kebutuhan tim. Sampel bahan dan harga final dikonfirmasi admin sebelum produksi.</p><a className="button primary" href={wa}>Tanya bahan & printing <b><WhatsAppIcon /></b></a></div></section></main>; }
