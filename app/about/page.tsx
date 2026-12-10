import type { Metadata } from "next";
import AboutClient from "./AboutClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Itoby Infotech Pvt. Ltd. | Web & AI Company",
  description:
    "Learn about Itoby Infotech Pvt. Ltd. — a leading web development, mobile app, AI solutions & enterprise custom software company for global businesses.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutClient />;
}
