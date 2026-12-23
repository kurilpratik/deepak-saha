import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";
import { getArtworks, getWrittenArticles } from "@/lib/content";

export const dynamic = "force-static";

/** Pages with stand-in content are marked noindex, so they stay out of here too. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteUrl) return [];
  const [articles, artworks] = await Promise.all([getWrittenArticles(), getArtworks()]);
  const paths = [
    "/",
    "/articles/",
    ...(artworks.some((a) => a.demo) ? [] : ["/art/"]),
    ...articles.filter((a) => !a.demo).map((a) => `/articles/${a.slug}/`),
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
