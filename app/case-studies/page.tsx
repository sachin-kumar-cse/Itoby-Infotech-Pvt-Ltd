import type { Metadata } from "next";
import CaseStudiesHubClient from "./CaseStudiesHubClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Client Case Studies & Engineering Results | Itoby Infotech",
  description:
    "Explore real-world client case studies and technical results delivered by Itoby Infotech: SaaS platforms, AI voice agents, PropTech CRMs, and custom software.",
  path: "/case-studies",
});

export default function CaseStudiesHubPage() {
  return <CaseStudiesHubClient />;
}
