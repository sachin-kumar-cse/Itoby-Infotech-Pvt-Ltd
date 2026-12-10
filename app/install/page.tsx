import type { Metadata } from "next";
import InstallClient from "./InstallClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Install App - Progressive Web App",
  description:
    "Install the official Itoby Infotech Progressive Web App (PWA) on your mobile device or desktop for instant loading and offline capability.",
  path: "/install",
});

export default function InstallPage() {
  return <InstallClient />;
}
