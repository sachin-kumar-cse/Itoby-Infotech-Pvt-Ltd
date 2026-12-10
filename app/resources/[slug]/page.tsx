import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resourcesList } from "@/data/resourcesData";
import { buildPageMetadata } from "@/lib/seo";
import ResourceClient from "./ResourceClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return resourcesList.map((r) => ({
    slug: r.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const resource = resourcesList.find((r) => r.slug === slug);

  if (!resource) {
    return {
      title: "Technical Resources | Itoby Infotech",
    };
  }

  return buildPageMetadata({
    title: resource.title,
    description: resource.heroDescription,
    path: `/resources/${slug}`,
  });
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  const resource = resourcesList.find((r) => r.slug === slug);

  if (!resource) {
    notFound();
  }

  return <ResourceClient resource={resource} />;
}
