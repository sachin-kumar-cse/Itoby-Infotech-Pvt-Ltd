"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Calendar, Clock, ArrowLeft, Share2, Linkedin, Twitter, Facebook, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

interface BlogPostData {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  author: string;
  author_role: string;
  read_time: string;
  created_at: string;
}

import { fallbackBlogs } from "@/data/blogsData";

export default function BlogPostClient({ slug }: { slug: string }) {
  const router = useRouter();
  const initialFallback = fallbackBlogs.find((b) => b.slug === slug) || null;
  const initialRelated = fallbackBlogs.filter((b) => b.slug !== slug).slice(0, 3);

  const [post, setPost] = useState<BlogPostData | null>(initialFallback as BlogPostData | null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPostData[]>(initialRelated as BlogPostData[]);
  const [isLoading, setIsLoading] = useState(!initialFallback);
  const [shareUrl, setShareUrl] = useState(`https://www.itobyinfotech.com/blog/${slug}`);

  useEffect(() => {
    setShareUrl(window.location.href);
  }, [slug]);

  useEffect(() => {
    const fetchPost = async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug || "")
        .eq("is_published", true)
        .maybeSingle();

      if (!error && data) {
        setPost(data as BlogPostData);
        const { data: related } = await supabase
          .from("blog_posts")
          .select("id, slug, title, excerpt, category, image, read_time, created_at, author, author_role, content")
          .eq("is_published", true)
          .eq("category", data.category)
          .neq("id", data.id)
          .limit(3);
        if (related && related.length > 0) {
          setRelatedPosts(related as BlogPostData[]);
        }
      }
      setIsLoading(false);
    };
    fetchPost();
  }, [slug]);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-6">The article you're looking for doesn't exist.</p>
          <Button onClick={() => router.push("/blog")}>Back to Blog</Button>
        </div>
      </div>
    );
  }

  const normalizeInternalHref = (href?: string) => {
    if (!href) return "#";
    const clean =
      href
        .replace(/^https?:\/\/(www\.)?itobyinfotech\.com/i, "")
        .replace(/\/$/, "") || "/";
    const linkRewrites: Record<string, string> = {
      "/services/saas-development": "/services/saas-development-company",
      "/services/custom-software-development": "/services/software-solutions",
      "/services/web-development-company": "/services/web-design",
      "/services/mobile-app-development": "/services/mobile-app",
    };
    return linkRewrites[clean] || href;
  };

  const sanitizeHtmlContent = (html: string) =>
    html
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
      .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  const isHtmlContent = /^\s*<(?:p|h[1-6]|div|section|article|ul|ol|blockquote)\b/i.test(
    post.content
  );

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.1),transparent_50%)]" />
        
        <div className="container-wide relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <Link 
              href="/blog"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ArrowLeft size={16} />
              Back to Blog
            </Link>

            <Badge className="mb-4">{post.category}</Badge>
            
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{formatDate(post.created_at)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{post.read_time}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="container-wide mb-12"
      >
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-[2/1] rounded-2xl overflow-hidden">
            <Image
              src={post.image || "/images/og-default.png"}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <section className="pb-20">
        <div className="container-wide">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-[1fr_280px] gap-8 lg:gap-12">
              {/* Main Content */}
              <motion.article
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                className="prose prose-lg dark:prose-invert max-w-none
                  prose-headings:font-display prose-headings:font-bold
                  prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
                  prose-p:text-muted-foreground prose-p:leading-relaxed
                  prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
              >
                {isHtmlContent ? (
                  <div dangerouslySetInnerHTML={{ __html: sanitizeHtmlContent(post.content) }} />
                ) : (
                  <ReactMarkdown
                    components={{
                      h1: ({ children }) => {
                        const text = String(children).trim();
                        if (text.toLowerCase() === post.title.trim().toLowerCase()) {
                          return null;
                        }
                        return <h2>{children}</h2>;
                      },
                      a: ({ href, children }) => {
                        const resolved = normalizeInternalHref(href);
                        const isInternal =
                          resolved.startsWith("/") ||
                          resolved.startsWith("https://www.itobyinfotech.com");
                        if (isInternal) {
                          const path = resolved.replace("https://www.itobyinfotech.com", "") || "/";
                          return <Link href={path}>{children}</Link>;
                        }
                        return (
                          <a href={resolved} target="_blank" rel="noopener noreferrer">
                            {children}
                          </a>
                        );
                      },
                    }}
                  >
                    {post.content}
                  </ReactMarkdown>
                )}
              </motion.article>

              {/* Sidebar */}
              <aside className="space-y-6 order-first lg:order-last">
                {/* Author Card */}
                <Card className="bg-card border-border sticky top-24">
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                        <User className="w-8 h-8 text-primary" />
                      </div>
                      <h4 className="font-display font-bold">{post.author}</h4>
                      <p className="text-sm text-muted-foreground">{post.author_role}</p>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h5 className="font-medium text-sm mb-3">Share this article</h5>
                      <div className="flex justify-center gap-3">
                        <a
                          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Twitter size={18} />
                        </a>
                        <a
                          href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(post.title)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Linkedin size={18} />
                        </a>
                        <a
                          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Facebook size={18} />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="section-padding bg-secondary/30">
          <div className="container-wide">
            <h2 className="font-display text-2xl font-bold mb-8">Related Articles</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              {relatedPosts.map((relPost) => (
                <Link
                  key={relPost.id}
                  href={`/blog/${relPost.slug}`}
                  className="group block rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={relPost.image || "/images/og-default.png"}
                      alt={relPost.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <Badge className="mb-3">{relPost.category}</Badge>
                    <h3 className="font-display text-lg font-bold group-hover:text-primary transition-colors line-clamp-2">
                      {relPost.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2">{formatDate(relPost.created_at)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
