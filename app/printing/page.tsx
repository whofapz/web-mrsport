import type { Metadata } from "next";
import PrintingView from "@/components/PrintingView";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Printing Jersey Jogja", description: "Printing sublimasi full print, sablon, dan bordir untuk jersey custom MR Sport Apparel." };

export default async function PrintingPage() {
  return <PrintingView content={await getContent()} />;
}
