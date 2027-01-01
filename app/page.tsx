import HomeView from "@/components/HomeView";
import { getCatalog } from "@/lib/catalog";
import { getContent } from "@/lib/content";

export default async function Home() {
  const [catalog, content] = await Promise.all([getCatalog(), getContent()]);
  return <HomeView content={content} catalog={catalog} />;
}
