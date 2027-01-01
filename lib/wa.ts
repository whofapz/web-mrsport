import { contentDefaults } from "@/lib/content-schema";

export const waLink = (content: Record<string, string>, message: string) =>
  `https://wa.me/${content["site.whatsapp"] || contentDefaults["site.whatsapp"]}?text=${encodeURIComponent(message)}`;
