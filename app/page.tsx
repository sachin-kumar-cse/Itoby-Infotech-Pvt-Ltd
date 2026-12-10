import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsMarqueeSection } from "@/components/sections/ClientsMarqueeSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Website Development Company | AI, SaaS & Software | Itoby Infotech",
  description:
    "Itoby Infotech Pvt. Ltd. is a premier website development company & SaaS lab engineering custom software, mobile apps, digital marketing & AI solutions.",
  path: "/",
  noBrandSuffix: true,
});

const StatsCounterSection = dynamic(() =>
  import("@/components/sections/StatsCounterSection").then((m) => m.StatsCounterSection)
);
const AboutPreviewSection = dynamic(() =>
  import("@/components/sections/AboutPreviewSection").then((m) => m.AboutPreviewSection)
);
const ServicesSection = dynamic(() =>
  import("@/components/sections/ServicesSection").then((m) => m.ServicesSection)
);
const IndustriesSection = dynamic(() =>
  import("@/components/sections/IndustriesSection").then((m) => m.IndustriesSection)
);
const WhyChooseUsSection = dynamic(() =>
  import("@/components/sections/WhyChooseUsSection").then((m) => m.WhyChooseUsSection)
);
const ProcessSection = dynamic(() =>
  import("@/components/sections/ProcessSection").then((m) => m.ProcessSection)
);
const FeaturedProjectsSection = dynamic(() =>
  import("@/components/sections/FeaturedProjectsSection").then((m) => m.FeaturedProjectsSection)
);
const AwardsSection = dynamic(() =>
  import("@/components/sections/AwardsSection").then((m) => m.AwardsSection)
);
const TechStackSection = dynamic(() =>
  import("@/components/sections/TechStackSection").then((m) => m.TechStackSection)
);
const FAQSection = dynamic(() =>
  import("@/components/sections/FAQSection").then((m) => m.FAQSection)
);
const BlogPreviewSection = dynamic(() =>
  import("@/components/sections/BlogPreviewSection").then((m) => m.BlogPreviewSection)
);
const CTASection = dynamic(() =>
  import("@/components/sections/CTASection").then((m) => m.CTASection)
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientsMarqueeSection />
      <StatsCounterSection />
      <AboutPreviewSection />
      <ServicesSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <FeaturedProjectsSection />
      <AwardsSection />
      <TechStackSection />
      <FAQSection />
      <BlogPreviewSection />
      <CTASection />
    </>
  );
}
