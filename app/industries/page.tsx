import type { Metadata } from "next";
import IndustriesHubClient from "./IndustriesHubClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Industry Solutions & IT Expertise",
  description: "Explore tailored software engineering, web design, and AI solutions across industry verticals including Healthcare, Real Estate, FinTech, Insurance, EdTech, Logistics, Manufacturing, and Retail.",
  path: "/industries",
});

export default function IndustriesPage() {
  return <IndustriesHubClient />;
}
