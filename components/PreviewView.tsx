"use client";

import HomeView from "@/components/HomeView";
import ContactView from "@/components/ContactView";
import CatalogView from "@/components/CatalogView";
import PrintingView from "@/components/PrintingView";
import SewaView from "@/components/SewaView";
import ProsesView from "@/components/ProsesView";
import PartnerView from "@/components/PartnerView";
import { useDraft } from "@/lib/draft";
import type { JerseyItem } from "@/data/catalog";

export default function PreviewView({ content, catalog }: { content: Record<string, string>; catalog: JerseyItem[] }) {
  const { page } = useDraft();
  const target = page ?? "beranda";
  if (target === "kontak") return <ContactView content={content} />;
  if (target === "katalog") return <CatalogView catalog={catalog} content={content} />;
  if (target === "printing") return <PrintingView content={content} />;
  if (target === "sewa") return <SewaView content={content} />;
  if (target === "proses") return <ProsesView content={content} />;
  if (target === "partner") return <PartnerView content={content} />;
  return <HomeView content={content} catalog={catalog} />;
}
