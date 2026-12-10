import type { Metadata } from "next";
import Microsoft365Client from "./Microsoft365Client";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Microsoft 365 Migration & Support",
  description:
    "Seamless Microsoft 365 deployment, Exchange email, SharePoint architecture, Teams integration, and enterprise cloud migration by Itoby Infotech.",
  path: "/services/microsoft-365",
});

export default function Microsoft365Page() {
  return <Microsoft365Client />;
}
