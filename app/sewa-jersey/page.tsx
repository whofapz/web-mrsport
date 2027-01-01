import type { Metadata } from "next";
import SewaView from "@/components/SewaView";
import { getContent, contentText } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: contentText(c, "seo.sewa.title"), description: contentText(c, "seo.sewa.description") };
}

export default async function SewaPage() {
  return <SewaView content={await getContent()} />;
}
