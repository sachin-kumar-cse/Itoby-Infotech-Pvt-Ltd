import type { Metadata } from "next";
import TechHubClient from "./TechHubClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Modern Tech Stacks & Development Tools",
  description: "Explore our core technology stacks including Next.js, React, Node.js, Flutter, Supabase, and AI models engineered for enterprise applications.",
  path: "/technology",
});

export default function TechnologyPage() {
  return <TechHubClient />;
}
