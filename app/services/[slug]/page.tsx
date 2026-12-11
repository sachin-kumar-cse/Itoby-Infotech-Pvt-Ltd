import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { detailedServicesList } from "@/data/servicesData";
import { buildPageMetadata } from "@/lib/seo";
import ServicesSlugClient from "./ServicesSlugClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = detailedServicesList.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | Itoby Infotech",
    };
  }

  return buildPageMetadata({
    title: service.seoTitle || service.title,
    description: service.metaDescription || service.heroDescription,
    path: `/services/${slug}`,
  });
}

const REDIRECTED_SERVICE_SLUGS = new Set([
  "custom-software-development",
  "mobile-app-development",
  "web-development-company",
]);

export async function generateStaticParams() {
  return detailedServicesList
    .filter((s) => !REDIRECTED_SERVICE_SLUGS.has(s.slug))
    .map((s) => ({ slug: s.slug }));
}

export default async function ServiceSlugPage({ params }: Props) {
  const { slug } = await params;
  const service = detailedServicesList.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }
  return <ServicesSlugClient slug={slug} />;
}
