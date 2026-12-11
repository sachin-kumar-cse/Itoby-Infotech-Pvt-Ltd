import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostClient from "./BlogPostClient";
import { fallbackBlogs } from "@/data/blogsData";
import { supabase } from "@/integrations/supabase/client";
import { generateBlogJsonLd, generateBreadcrumbJsonLd, type BlogSEOData } from "@/hooks/useBlogSEO";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getBlogPost(slug: string): Promise<BlogSEOData | null> {
  const local = fallbackBlogs.find((b) => b.slug === slug);
  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("slug, title, excerpt, category, author, author_role, image, created_at, updated_at, content")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();

    if (!error && data) {
      return data as BlogSEOData;
    }
  } catch {
    // Fall back to static blog data if Supabase is unreachable during build/SSR
  }
  return (local as BlogSEOData | undefined) || null;
}

export async function generateStaticParams() {
  return fallbackBlogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: "Article Not Found | Itoby Infotech",
    };
  }

  const fullTitle = `${post.title} | Itoby Infotech`;
  const description = post.excerpt || "Read this article on Itoby Infotech's official tech blog.";
  const canonicalUrl = `https://www.itobyinfotech.com/blog/${slug}`;
  const ogImage = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `https://www.itobyinfotech.com${post.image}`
    : "https://www.itobyinfotech.com/images/og-default.png";

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: "Itoby Infotech",
      type: "article",
      ...(post.created_at ? { publishedTime: post.created_at } : {}),
      ...(post.updated_at ? { modifiedTime: post.updated_at } : {}),
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@itobyinfotech",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) {
    notFound();
  }

  const blogJsonLd = generateBlogJsonLd(post);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(post);

  return (
    <>
      {blogJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
        />
      )}
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <BlogPostClient slug={slug} />
    </>
  );
}
