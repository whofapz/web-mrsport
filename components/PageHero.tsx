import Link from "next/link";
import { getContent } from "@/lib/content";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default async function PageHero({ kicker, title, accent, text, cta = true, showCatalogLink = true }: { kicker: string; title: string; accent?: string; text: string; cta?: boolean; showCatalogLink?: boolean }) {
  const c = await getContent();
  return (
    <section className="page-hero">
      <p className="eyebrow">{kicker}</p>
      <h1>{title} {accent && <em>{accent}</em>}</h1>
      <p>{text}</p>
      {cta && (
        <div className="actions" style={{ marginTop: 28 }}>
          <a className="button primary" href={waLink(c, "Halo MR Sport, saya ingin konsultasi jersey custom.")}>Mulai konsultasi <b><WhatsAppIcon /></b></a>
          {showCatalogLink && <Link className="button ghost" href="/katalog">Lihat katalog</Link>}
        </div>
      )}
    </section>
  );
}
