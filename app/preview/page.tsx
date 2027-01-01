import type { Metadata } from "next";
import PreviewView from "@/components/PreviewView";
import { getCatalog } from "@/lib/catalog";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };

// Halaman untuk iframe preview di /admin. Konten live dari server, lalu ditimpa draft lewat postMessage.
export default async function PreviewPage() {
  const [catalog, content] = await Promise.all([getCatalog(), getContent()]);
  return <PreviewView content={content} catalog={catalog} />;
}
