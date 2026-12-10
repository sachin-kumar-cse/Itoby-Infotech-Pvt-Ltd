import type { Metadata } from "next";
import ComparisonHubClient from "./ComparisonHubClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tech Stack & Framework Comparisons",
  description: "In-depth technical comparisons analyzing Next.js vs React, Flutter vs React Native, and web frameworks for software decision-makers.",
  path: "/comparison",
});

export default function ComparisonHubPage() {
  return <ComparisonHubClient />;
}
