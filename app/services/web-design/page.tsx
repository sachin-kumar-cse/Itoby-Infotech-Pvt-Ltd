import type { Metadata } from "next";
import WebDesignClient from "./WebDesignClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Development Company | Custom Next.js & Web Apps | Itoby Infotech",
  description:
    "Leading website development company engineering custom Next.js web applications, headless e-commerce storefronts, and high-performance web portals.",
  path: "/services/web-design",
});

export default function WebDesignPage() {
  return <WebDesignClient />;
}
