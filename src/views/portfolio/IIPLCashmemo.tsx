import { CaseStudyTemplate } from "@/components/CaseStudyTemplate";
import heroImage from "@/assets/portfolio/iipl-cashmemo.webp";
import billingImage from "@/assets/portfolio/iipl-billing.webp";
import rentingImage from "@/assets/portfolio/rent-itoby.png";

const caseStudy = {
  title: "IIPL Cashmemo – Instant Digital Cash Memo & POS Receipt SaaS",
  category: "Proprietary SaaS",
  client: "Itoby Infotech (IIPL SaaS Lab)",
  duration: "4 months",
  year: "2026",
  heroImage: heroImage,
  alt: "IIPL Cashmemo digital cash receipt and tenant billing portal",
  overview:
    "Enterprise cash memo and retail receipt generation SaaS engineered by Itoby Infotech Pvt. Ltd. (IIPL) for instant digital receipts, tenant rent & commercial electricity billing, thermal printer output, and one-click WhatsApp PDF sharing.",
  challenge: [
    "Manual handwritten cash memos caused calculation errors and lacked verifiable digital audit trails.",
    "Retail and property managers needed instant thermal receipt formatting alongside crisp A4/SVG invoice printing.",
    "Slow billing workflows delayed counter checkout and WhatsApp customer invoice delivery.",
    "Lack of unified ledger records for commercial utility charges, rent receipts, and cash sales."
  ],
  solution: [
    "Engineered an instant digital cash memo builder with automated subtotal, discount, and tax calculation.",
    "Built high-DPI vector SVG and thermal-printer-ready receipt layouts for zero-blur printing.",
    "Integrated direct WhatsApp PDF sharing so businesses can dispatch verified receipts in seconds.",
    "Implemented real-time cloud ledger sync backed by PostgreSQL with role-based access control."
  ],
  results: [
    { metric: "Receipt Output", value: "Thermal & SVG" },
    { metric: "Delivery", value: "WhatsApp PDF" },
    { metric: "Stack", value: "Next.js + TS" },
    { metric: "Database", value: "Supabase RLS" }
  ],
  techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "SVG Print Engine"],
  relatedProjects: [
    {
      title: "IIPL Billing SaaS",
      category: "Proprietary SaaS",
      image: billingImage,
      path: "/portfolio/iipl-billing"
    },
    {
      title: "Rent Itoby – Rental CRM Dashboard",
      category: "Software",
      image: rentingImage,
      path: "/portfolio/rent-itoby"
    }
  ]
};

const IIPLCashmemo = () => <CaseStudyTemplate caseStudy={caseStudy} />;

export default IIPLCashmemo;
