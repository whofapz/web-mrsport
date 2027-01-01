import type { Metadata } from "next";
import ContactView from "@/components/ContactView";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Kontak & Lokasi", description: "Hubungi MR Sport Apparel untuk jersey custom. Datang langsung ke workshop di Segoroyoso, Bantul, atau chat WhatsApp." };

export default async function KontakPage() {
  return <ContactView content={await getContent()} />;
}
