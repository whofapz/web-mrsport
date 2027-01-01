import { supabase } from "@/lib/supabase";
import { catalog as fallback, type JerseyItem } from "@/data/catalog";

export type { JerseyItem };

// Public read: cache 60s, tag for invalidation from admin if needed.
export async function getCatalog(): Promise<JerseyItem[]> {
  "use cache";
  const { cacheLife, cacheTag } = await import("next/cache");
  cacheLife("minutes");
  cacheTag("catalog");
  if (!supabase) return fallback;
  const { data, error } = await supabase
    .from("catalog")
    .select("id,name,base,accent,ink,pattern,number,note,image")
    .order("sort_order", { ascending: true });
  if (error || !data || data.length === 0) return fallback;
  return data as JerseyItem[];
}
