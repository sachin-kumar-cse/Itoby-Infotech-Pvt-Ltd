import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudiesList } from "@/data/caseStudiesData";
import { buildPageMetadata } from "@/lib/seo";
import CaseStudySlugClient from "./CaseStudySlugClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = caseStudiesList.find((cs) => cs.slug === slug);

  if (!caseStudy) {
    return {
      title: "Case Study | Itoby Infotech",
    };
  }

  return buildPageMetadata({
    title: caseStudy.title,
    description: caseStudy.heroDescription,
    path: `/case-studies/${slug}`,
    type: "article",
  });
}

export async function generateStaticParams() {
  return caseStudiesList.map((cs) => ({ slug: cs.slug }));
}

export default async function CaseStudySlugPage({ params }: Props) {
  const { slug } = await params;
  const caseStudy = caseStudiesList.find((cs) => cs.slug === slug);
  if (!caseStudy) {
    notFound();
  }
  return <CaseStudySlugClient slug={slug} />;
}
