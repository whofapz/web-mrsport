import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { getContent, contentText } from "@/lib/content";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export const metadata: Metadata = { title: "Sewa Jersey Jogja", description: "Sewa jersey untuk turnamen, event, dan kebutuhan tim di Yogyakarta. Cek ketersediaan ukuran dan tarif lewat WhatsApp." };

export default async function SewaPage() {
  const c = await getContent();
  return (
    <main>
      <PageHero kicker="Sewa jersey" title="Butuh cepat?" accent="Sewa aja." text="Turnamen dadakan atau event sekolah yang butuh jersey lengkap. Cek stok ukuran dan jadwal lewat chat." />
      <section className="section">
        <div style={{ marginBottom: 44, overflow: "hidden", borderRadius: 2 }}>
          <Image
            src={contentText(c, "image.sewa")}
            alt="Sewa Jersey Blue Sky Edition MR Sport, setelan jersey siap pakai"
            width={2688}
            height={1512}
            sizes="(max-width: 800px) 100vw, 84vw"
            quality={100}
            unoptimized
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
        <div className="prose" style={{ marginTop: 60 }}><h2>Syarat & ketentuan</h2><ul><li>KTP atau identitas penanggung jawab sebagai jaminan.</li><li>Jersey dikembalikan dalam keadaan kotor.</li><li>Keterlambatan pengembalian dikenakan biaya tambahan.</li><li>Ketersediaan ukuran dan tanggal dikonfirmasi admin.</li></ul><a className="button primary" href={waLink(c, "Halo MR Sport, saya mau tanya sewa jersey. Tanggal kebutuhan: ")}>Cek ketersediaan <b><WhatsAppIcon /></b></a></div>
      </section>
    </main>
  );
}
