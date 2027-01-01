import type { Metadata } from "next";
import PrintingView from "@/components/PrintingView";
import { getContent, contentText } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: contentText(c, "seo.printing.title"), description: contentText(c, "seo.printing.description") };
}

export default async function PrintingPage() {
  return <PrintingView content={await getContent()} />;
}
