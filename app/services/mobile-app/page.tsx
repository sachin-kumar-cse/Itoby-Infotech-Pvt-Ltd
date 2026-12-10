import type { Metadata } from "next";
import MobileAppClient from "./MobileAppClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Mobile App Development Services | Itoby Infotech",
  description:
    "Itoby Infotech Pvt. Ltd. builds native iOS, Android, and Flutter cross-platform mobile apps with real-time cloud sync, biometric security, and offline support.",
  path: "/services/mobile-app",
});

export default function MobileAppPage() {
  return <MobileAppClient />;
}
