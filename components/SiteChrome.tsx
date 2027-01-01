"use client";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import { contentText } from "@/lib/content-schema";
import { waLink } from "@/lib/wa";
import { useDraft } from "@/lib/draft";

export default function SiteChrome({ content, children }: { content: Record<string, string>; children: React.ReactNode }) {
  const { values } = useDraft();
  const c = values ? { ...content, ...values } : content;
  const wa = waLink(c, "Halo MR Sport, saya ingin konsultasi jersey custom.");
  return (
    <>
      <SiteHeader logo={contentText(c, "image.logo")} wa={wa} />
      {children}
      <SiteFooter logo={contentText(c, "image.logo")} instagram={contentText(c, "site.instagram")} wa={wa} />
      <WhatsAppFab wa={wa} />
    </>
  );
}
