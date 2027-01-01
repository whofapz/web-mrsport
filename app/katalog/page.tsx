import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";
import { getCatalog } from "@/lib/catalog";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Katalog Contoh Desain Jersey Custom",
  description: "Lihat katalog contoh desain jersey custom MR Sport Apparel. Semua desain bisa diubah warna, logo, nama, dan nomor.",
  alternates: { canonical: "/katalog" },
  openGraph: { title: "Katalog Contoh Desain Jersey Custom — MR Sport Apparel", description: "Contoh desain jersey custom Jogja. Pilih, sesuaikan, pesan lewat WhatsApp." },
};

export default async function KatalogPage() {
  const [catalog, content] = await Promise.all([getCatalog(), getContent()]);
  return <CatalogView catalog={catalog} content={content} />;
}
