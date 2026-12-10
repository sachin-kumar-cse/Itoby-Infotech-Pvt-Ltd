import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Digital Services & Solutions",
  description:
    "Explore Itoby Infotech's full suite of digital services: custom web design, mobile app development, performance marketing, and enterprise software.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesClient />;
}
