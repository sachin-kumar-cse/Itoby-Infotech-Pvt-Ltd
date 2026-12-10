import type { Metadata } from "next";
import CareersClient from "./CareersClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers & Open Jobs",
  description:
    "Explore career opportunities at Itoby Infotech. We are hiring software engineers, UI/UX designers, mobile developers, and digital marketers.",
  path: "/careers",
});

export default function CareersPage() {
  return <CareersClient />;
}
