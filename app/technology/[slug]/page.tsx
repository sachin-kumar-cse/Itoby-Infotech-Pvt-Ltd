import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { technologyList } from "@/data/technologyData";
import { buildPageMetadata } from "@/lib/seo";
import TechClient from "./TechClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return technologyList.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tech = technologyList.find((t) => t.slug === slug);

  if (!tech) {
    return {
      title: "Technology Solutions | Itoby Infotech",
    };
  }

  const title = tech.seoTitle || tech.title || `${tech.name} Development Services`;
  const description = tech.metaDescription || tech.heroDescription;

  return buildPageMetadata({
    title,
    description,
    path: `/technology/${slug}`,
  });
}

export default async function TechnologyPage({ params }: Props) {
  const { slug } = await params;
  const tech = technologyList.find((t) => t.slug === slug);

  if (!tech) {
    notFound();
  }

  return <TechClient tech={tech} />;
}

