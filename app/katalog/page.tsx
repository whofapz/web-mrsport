import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import { getCatalog } from "@/lib/catalog";
import { getContent, contentText } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: contentText(c, "seo.katalog.title"),
    description: contentText(c, "seo.katalog.description"),
    alternates: { canonical: "/katalog" },
    openGraph: { title: contentText(c, "seo.katalog.title"), description: contentText(c, "seo.katalog.description") },
  };
}

export default async function KatalogPage() {
  const [catalog, content] = await Promise.all([getCatalog(), getContent()]);
  return <CatalogView catalog={catalog} content={content} />;
}
