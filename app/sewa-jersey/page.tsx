import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { whatsappUrl } from "@/config/site";

export const metadata: Metadata = { title: "Sewa Jersey Jogja", description: "Sewa jersey untuk turnamen, event, dan kebutuhan tim di Yogyakarta. Cek ketersediaan ukuran dan tarif lewat WhatsApp." };

export default function SewaPage() {
  return (
    <main>
      <PageHero kicker="Sewa jersey" title="Butuh cepat?" accent="Sewa aja." text="Turnamen dadakan atau event sekolah yang butuh jersey lengkap. Cek stok ukuran dan jadwal lewat chat." />
      <section className="section">
        <div style={{ marginBottom: 44, overflow: "hidden", borderRadius: 2 }}>
          <Image
            src="/images/sewa.jpeg"
            alt="Sewa Jersey Blue Sky Edition MR Sport, setelan jersey siap pakai"
            width={2688}
            height={1512}
            sizes="(max-width: 800px) 100vw, 84vw"
            quality={100}
            unoptimized
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
        <div className="prose" style={{ marginTop: 60 }}><h2>Syarat & ketentuan</h2><ul><li>KTP atau identitas penanggung jawab sebagai jaminan.</li><li>Jersey dikembalikan bersih, tanpa kerusakan berat.</li><li>Keterlambatan pengembalian dikenakan biaya tambahan.</li><li>Ketersediaan ukuran dan tanggal dikonfirmasi admin.</li><li>Biaya cuci dan ongkir antar-jemput menyesuaikan kesepakatan.</li></ul><a className="button primary" href={whatsappUrl("Halo MR Sport, saya mau tanya sewa jersey. Tanggal kebutuhan: ")}>Cek ketersediaan <b>↗</b></a></div>
      </section>
    </main>
  );
}
