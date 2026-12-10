import type { Metadata } from "next";
import { Suspense } from "react";
import RequestQuoteClient from "./RequestQuoteClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Request a Quote - Project Estimate",
  description:
    "Get a custom price estimate for your web design, mobile app, digital marketing, or enterprise software project from Itoby Infotech.",
  path: "/request-quote",
});

export default function RequestQuotePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <RequestQuoteClient />
    </Suspense>
  );
}
