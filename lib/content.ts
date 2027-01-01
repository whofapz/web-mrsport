import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "@/lib/supabase";
import { contentDefaults } from "@/lib/content-schema";

export async function getContent(): Promise<Record<string, string>> {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-content");
  if (!supabase) return contentDefaults;
  const { data, error } = await supabase.from("content").select("key,value");
  if (error || !data) return contentDefaults;
  return { ...contentDefaults, ...Object.fromEntries(data.map((row) => [row.key, row.value])) };
}

export const contentText = (content: Record<string, string>, key: string) => content[key] ?? contentDefaults[key] ?? "";
