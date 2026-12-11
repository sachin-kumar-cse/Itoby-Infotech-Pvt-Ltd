import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import JobDetailsClient from "./JobDetailsClient";
import { supabase } from "@/integrations/supabase/client";
import { getJobSlug, getJobInternalId, isValidUuid, JOB_SLUG_MAP } from "@/data/jobHelpers";
import { getJobById } from "@/data/jobs";
import { buildPageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ id: string }>;
}

async function resolveJobDetails(id: string) {
  const mappedSlug = JOB_SLUG_MAP[id];
  const lookupId = mappedSlug ?? id;
  const internalId = getJobInternalId(lookupId);
  const targetId = isValidUuid(internalId) ? internalId : isValidUuid(lookupId) ? lookupId : null;

  let job = null;
  if (targetId) {
    try {
      const { data } = await supabase
        .from("jobs")
        .select("*")
        .eq("id", targetId)
        .maybeSingle();
      job = data;
    } catch {
      // Fall back to static jobs catalog
    }
  }

  const slug = getJobSlug({ id: job ? internalId : lookupId, title: job?.title });
  const localJob = getJobById(slug) || getJobById(lookupId);
  const found = Boolean(job || localJob || lookupId === "ui-ux-designer");

  return {
    found,
    internalId,
    slug,
    title: job?.title || localJob?.title || (lookupId === "ui-ux-designer" ? "UI/UX Designer" : "Career Opportunity"),
    description:
      job?.description ||
      localJob?.description ||
      "Apply for this open position at Itoby Infotech Pvt. Ltd.",
    location: job?.location || localJob?.location || "Remote",
    type: job?.type || localJob?.type || "Full-time",
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const resolved = await resolveJobDetails(id);

  if (!resolved.found) {
    return {
      title: "Career Position Not Found | Itoby Infotech",
    };
  }

  return buildPageMetadata({
    title: `${resolved.title} Careers`,
    description: resolved.description,
    path: `/careers/${resolved.slug}`,
  });
}

export default async function JobDetailsPage({ params }: Props) {
  const { id } = await params;

  if (JOB_SLUG_MAP[id]) {
    redirect(`/careers/${JOB_SLUG_MAP[id]}`);
  }

  const resolved = await resolveJobDetails(id);
  if (!resolved.found) {
    notFound();
  }

  const validThroughDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: resolved.title,
    description: resolved.description,
    identifier: {
      "@type": "PropertyValue",
      name: "Itoby Infotech Pvt. Ltd.",
      value: resolved.internalId,
    },
    hiringOrganization: {
      "@type": "Organization",
      name: "Itoby Infotech Pvt. Ltd.",
      sameAs: "https://www.itobyinfotech.com",
      logo: "https://www.itobyinfotech.com/images/itoby-brand-logo.png",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: resolved.location,
        addressCountry: "IN",
      },
    },
    employmentType: resolved.type.toUpperCase().replace(/-/g, "_"),
    validThrough: validThroughDate,
    directApply: true,
    url: `https://www.itobyinfotech.com/careers/${resolved.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <JobDetailsClient id={id} />
    </>
  );
}
