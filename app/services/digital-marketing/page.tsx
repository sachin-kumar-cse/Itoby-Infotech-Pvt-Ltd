import type { Metadata } from "next";
import DigitalMarketingClient from "./DigitalMarketingClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Digital Marketing & SEO Services",
  description:
    "Drive target traffic and conversions with data-driven digital marketing, SEO, Google Ads, Meta Ads, and AI search optimization by Itoby Infotech.",
  path: "/services/digital-marketing",
});

export default function DigitalMarketingPage() {
  return <DigitalMarketingClient />;
}
