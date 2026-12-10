import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productsList } from "@/data/productsData";
import { buildPageMetadata } from "@/lib/seo";
import ProductSlugClient from "./ProductSlugClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = productsList.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "SaaS Product | Itoby Infotech",
    };
  }

  return buildPageMetadata({
    title: `${product.name} - ${product.tagline}`,
    description: product.heroDescription,
    path: `/products/${slug}`,
  });
}

export async function generateStaticParams() {
  return productsList.map((p) => ({ slug: p.slug }));
}

export default async function ProductSlugPage({ params }: Props) {
  const { slug } = await params;
  const product = productsList.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }
  return <ProductSlugClient slug={slug} />;
}
