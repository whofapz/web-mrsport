import type { Metadata } from "next";
import PartnerView from "@/components/PartnerView";
import { getContent, contentText } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: contentText(c, "seo.partner.title"), description: contentText(c, "seo.partner.description") };
}

export default async function PartnerPage() {
  return <PartnerView content={await getContent()} />;
}
