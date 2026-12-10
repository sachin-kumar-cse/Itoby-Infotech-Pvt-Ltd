import type { Metadata } from "next";
import PrivacyPolicyClient from "./PrivacyPolicyClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the official Privacy Policy of Itoby Infotech. Learn how we collect, use, encrypt, and safeguard your personal information and data privacy.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <PrivacyPolicyClient />;
}
