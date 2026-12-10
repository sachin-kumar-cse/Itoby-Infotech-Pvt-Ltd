import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locationsList } from "@/data/locationsData";
import { buildPageMetadata } from "@/lib/seo";
import LocationClient from "./LocationClient";

interface Props {
  params: Promise<{ city: string; service: string }>;
}

export async function generateStaticParams() {
  return locationsList.map((loc) => ({
    city: loc.citySlug,
    service: loc.serviceSlug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, service } = await params;
  const loc = locationsList.find(
    (l) => l.citySlug === city && l.serviceSlug === service
  );

  if (!loc) {
    return {
      title: "Location Services | Itoby Infotech",
    };
  }

  return buildPageMetadata({
    title: loc.title,
    description: loc.heroDescription,
    path: `/locations/${city}/${service}`,
  });
}

export default async function LocationPage({ params }: Props) {
  const { city, service } = await params;
  const loc = locationsList.find(
    (l) => l.citySlug === city && l.serviceSlug === service
  );

  if (!loc) {
    notFound();
  }

  return <LocationClient data={loc} />;
}
