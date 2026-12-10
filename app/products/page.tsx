import type { Metadata } from "next";
import ProductsHubClient from "./ProductsHubClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SaaS Software Products & AI Platforms | Itoby Infotech",
  description:
    "Explore proprietary SaaS software products engineered by Itoby Infotech Pvt. Ltd., including IIPL Lead, IIPL Billing, IIPL Renting, IIPL Cashmemo, and IIPL Calling AI Voice Agents.",
  path: "/products",
});

export default function ProductsHubPage() {
  return <ProductsHubClient />;
}
