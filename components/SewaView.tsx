"use client";

import Image from "next/image";
import { useDraft } from "@/lib/draft";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function SewaView({ content }: { content: Record<string, string> }) {
  const { values } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const t = (key: string) => contentText(c, key);
  return (
    <main>
      <section className="page-hero">
        <p className="eyebrow">{t("sewa.hero.kicker")}</p>
        <h1>{t("sewa.hero.title")} <em>{t("sewa.hero.titleAccent")}</em></h1>
        <p>{t("sewa.hero.text")}</p>
      </section>
      <section className="section">
        <div style={{ marginBottom: 44, overflow: "hidden", borderRadius: 2 }}>
          <Image
            src={t("image.sewa")}
            alt="Sewa Jersey Blue Sky Edition MR Sport, setelan jersey siap pakai"
            width={2688}
            height={1512}
            sizes="(max-width: 800px) 100vw, 84vw"
            quality={100}
            unoptimized
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
        <div className="prose" style={{ marginTop: 60 }}>
          <h2>{t("sewa.terms.title")}</h2>
          <ul>
            {[1, 2, 3, 4].map((n) => <li key={n}>{t(`sewa.terms.${n}`)}</li>)}
          </ul>
          <a className="button primary" href={waLink(c, "Halo MR Sport, saya mau tanya sewa jersey. Tanggal kebutuhan: ")}>{t("sewa.button")} <b><WhatsAppIcon /></b></a>
        </div>
      </section>
    </main>
  );
}
