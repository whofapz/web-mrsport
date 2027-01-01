"use client";

import SiteHeader from "@/components/SiteHeader";
import type { NavLabels } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";
import { useDraft } from "@/lib/draft";

export default function SiteChrome({ content, children }: { content: Record<string, string>; children: React.ReactNode }) {
  const { values } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const wa = waLink(c, "Halo MR Sport, saya ingin konsultasi jersey custom.");
  const labels: NavLabels = {
    katalog: contentText(c, "site.nav.katalog"),
    printing: contentText(c, "site.nav.printing"),
    sewa: contentText(c, "site.nav.sewa"),
    proses: contentText(c, "site.nav.proses"),
    partner: contentText(c, "site.nav.partner"),
    kontak: contentText(c, "site.nav.kontak"),
  };
  return (
    <>
      <SiteHeader logo={contentText(c, "image.logo")} wa={wa} labels={labels} />
      {children}
      <SiteFooter logo={contentText(c, "image.logo")} instagram={contentText(c, "site.instagram")} wa={wa} tagline={contentText(c, "site.footer.tagline")} copyright={contentText(c, "site.footer.copyright")} catalogLabel={labels.katalog} processLabel={labels.proses} />
      <WhatsAppFab wa={wa} />
    </>
  );
}
