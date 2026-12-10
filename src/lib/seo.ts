import type { Metadata } from "next";

export const SITE_URL = "https://www.itobyinfotech.com";
export const SITE_NAME = "Itoby Infotech";
export const BRAND_LOGO_URL = `${SITE_URL}/images/itoby-brand-logo.png`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-default.png`;

export interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  noBrandSuffix?: boolean;
}

/**
 * Builds consistent Next.js Metadata with self-referencing canonical URL,
 * Open Graph tags, and Twitter card metadata across all App Router pages.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  imageAlt,
  noBrandSuffix = false,
}: PageMetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle =
    noBrandSuffix || /itoby infotech/i.test(title) ? title : `${title} | ${SITE_NAME}`;
  const ogImageUrl = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`
    : DEFAULT_OG_IMAGE;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt || fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@itobyinfotech",
      title: fullTitle,
      description,
      images: [ogImageUrl],
    },
  };
}
