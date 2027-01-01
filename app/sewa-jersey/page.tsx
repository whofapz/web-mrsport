import type { Metadata } from "next";
import SewaView from "@/components/SewaView";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Sewa Jersey Jogja", description: "Sewa jersey untuk turnamen, event, dan kebutuhan tim di Yogyakarta. Cek ketersediaan ukuran dan tarif lewat WhatsApp." };

export default async function SewaPage() {
  return <SewaView content={await getContent()} />;
}
