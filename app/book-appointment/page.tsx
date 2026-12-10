import type { Metadata } from "next";
import BookAppointmentClient from "./BookAppointmentClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book a Free Consultation",
  description:
    "Schedule a free 30-minute 1-on-1 strategy call with our software engineering & digital transformation architects at Itoby Infotech.",
  path: "/book-appointment",
});

export default function BookAppointmentPage() {
  return <BookAppointmentClient />;
}
