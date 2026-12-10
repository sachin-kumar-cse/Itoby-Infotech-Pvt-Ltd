import type { Metadata } from "next";
import LocationsHubClient from "./LocationsHubClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Global IT Services & Development Locations",
  description: "Itoby Infotech delivers web development, mobile app design, and custom software services across Noida, Delhi NCR, Bangalore, and Dubai.",
  path: "/locations",
});

export default function LocationsHubPage() {
  return <LocationsHubClient />;
}
