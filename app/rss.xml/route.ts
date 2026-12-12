import { NextResponse } from "next/server";
import { fallbackBlogs } from "@/data/blogsData";
import { supabase } from "@/integrations/supabase/client";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

const REDIRECTED_BLOG_SLUGS = new Set([
  "b2b-lead-generation-google-maps-scraping-ai-audits",
]);

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const postsBySlug = new Map(
    fallbackBlogs.map((p) => [
      p.slug,
      {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        category: p.category,
        created_at: p.created_at,
      },
    ])
  );

  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("slug, title, excerpt, category, created_at")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (!error && data) {
      for (const row of data) {
        if (REDIRECTED_BLOG_SLUGS.has(row.slug)) continue;
        postsBySlug.set(row.slug, {
          slug: row.slug,
          title: row.title,
          excerpt: row.excerpt,
          category: row.category,
          created_at: row.created_at,
        });
      }
    }
  } catch {
    // Serve static fallback posts if Supabase is unreachable
  }

  const items = Array.from(postsBySlug.values()).sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  const rssItems = items
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE_URL}/blog/${escapeXml(post.slug)}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${escapeXml(post.slug)}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.category)}</category>
      <pubDate>${new Date(post.created_at).toUTCString()}</pubDate>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Itoby Infotech Tech Blog &amp; Engineering Insights</title>
    <link>${SITE_URL}/blog</link>
    <description>Software engineering guides, Next.js tutorials, AI automation, and GEO/SEO insights from Itoby Infotech Pvt. Ltd.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
