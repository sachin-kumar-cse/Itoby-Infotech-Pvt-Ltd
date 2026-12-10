import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Engineering Portfolio & Case Studies | Itoby Infotech",
  description:
    "Explore Itoby Infotech's software engineering portfolio: custom SaaS platforms, mobile applications, AI agents, enterprise ERPs, and PropTech solutions.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return <PortfolioClient />;
}
