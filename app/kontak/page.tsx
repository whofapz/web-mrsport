import type { Metadata } from "next";
import ContactView from "@/components/ContactView";
import { getContent, contentText } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: contentText(c, "seo.kontak.title"), description: contentText(c, "seo.kontak.description") };
}

export default async function KontakPage() {
  return <ContactView content={await getContent()} />;
}
