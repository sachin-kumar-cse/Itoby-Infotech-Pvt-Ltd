import type { Metadata } from "next";
import BlogClient from "./BlogClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tech Blog & Insights",
  description:
    "Explore the latest software engineering guides, Next.js tutorials, AI trends, and digital growth strategies from the Itoby Infotech team.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogClient />;
}
