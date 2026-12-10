import type { Metadata } from "next";
import ResourcesHubClient from "./ResourcesHubClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Resources & Developer Checklists",
  description: "Free technical SEO audit checklists, web development glossaries, and software architecture whitepapers from Itoby Infotech.",
  path: "/resources",
});

export default function ResourcesHubPage() {
  return <ResourcesHubClient />;
}
