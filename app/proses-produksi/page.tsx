import type { Metadata } from "next";
import ProsesView from "@/components/ProsesView";
import { getContent, contentText } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: contentText(c, "seo.proses.title"), description: contentText(c, "seo.proses.description") };
}

export default async function ProsesPage() {
  return <ProsesView content={await getContent()} />;
}
