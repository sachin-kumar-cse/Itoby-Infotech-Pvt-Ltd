import type { Metadata } from "next";
import SoftwareSolutionsClient from "./SoftwareSolutionsClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Software Development Company | Itoby Infotech",
  description:
    "Itoby Infotech Pvt. Ltd. is a custom software development company engineering bespoke enterprise software, scalable microservices, custom ERP/CRM tools, and API integrations.",
  path: "/services/software-solutions",
});

export default function SoftwareSolutionsPage() {
  return <SoftwareSolutionsClient />;
}
