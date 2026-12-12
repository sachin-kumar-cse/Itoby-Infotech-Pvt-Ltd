import { MetadataRoute } from "next";
import { getSitemapRoutes, SITE_URL } from "@/lib/sitemapRoutes";
import { supabase } from "@/integrations/supabase/client";

export const revalidate = 3600;

const REDIRECTED_BLOG_SLUGS = new Set([
  "b2b-lead-generation-google-maps-scraping-ai-audits",
]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticAndCatalog = getSitemapRoutes();
  const seenPaths = new Set(staticAndCatalog.map((r) => r.path));
  const extraRoutes: MetadataRoute.Sitemap = [];

  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("slug, updated_at, created_at")
      .eq("is_published", true);

    if (!error && data) {
      for (const row of data) {
        if (REDIRECTED_BLOG_SLUGS.has(row.slug)) continue;
        const path = `/blog/${row.slug}`;
        if (seenPaths.has(path)) continue;
        seenPaths.add(path);
        const modDate = row.updated_at || row.created_at;
        extraRoutes.push({
          url: `${SITE_URL}${path}`,
          ...(modDate ? { lastModified: new Date(modDate) } : {}),
          changeFrequency: "weekly",
          priority: 0.8,
        });
      }
    }
  } catch {
    // Keep static sitemap routes if Supabase is unreachable
  }

  const baseEntries: MetadataRoute.Sitemap = staticAndCatalog.map(({ path: route, lastModified }) => ({
    url: `${SITE_URL}${route}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency: route === "" ? "daily" : route.startsWith("/blog") ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.9 : route.startsWith("/blog") ? 0.8 : 0.7,
  }));

  return [...baseEntries, ...extraRoutes];
}
