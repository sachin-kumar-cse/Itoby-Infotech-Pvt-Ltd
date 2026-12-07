import type { Metadata } from "next";
import { Suspense } from "react";
import RequestQuoteClient from "./RequestQuoteClient";

export const metadata: Metadata = {
  title: "Request a Quote - Project Estimate",
  description:
    "Get a custom price estimate for your web design, mobile app, digital marketing, or enterprise software project from Itoby Infotech.",
  alternates: {
    canonical: "https://www.itobyinfotech.com/request-quote",
  },
};

export default function RequestQuotePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <RequestQuoteClient />
    </Suspense>
  );
}
