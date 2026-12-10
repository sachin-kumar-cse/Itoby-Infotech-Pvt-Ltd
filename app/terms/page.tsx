import type { Metadata } from "next";
import TermsOfServiceClient from "./TermsOfServiceClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Read the official Terms of Service and legal agreements governing the use of Itoby Infotech web design, software development, and SaaS products.",
  path: "/terms",
});

export default function TermsPage() {
  return <TermsOfServiceClient />;
}
