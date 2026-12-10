import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Itoby Infotech Pvt. Ltd. | Free Consultation",
  description:
    "Get in touch with Itoby Infotech Pvt. Ltd. Request a free quote, book a strategy call, or visit our software engineering offices in Noida & global hubs.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactClient />;
}
