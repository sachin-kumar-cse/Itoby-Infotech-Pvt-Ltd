"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { TechArchitectureModal } from "@/components/ui/tech-architecture-modal";
import { ArrowRight, ArrowUpRight, Workflow } from "lucide-react";

type BrandIconComponent = ({ className }: { className?: string }) => JSX.Element;

const NextJsMark: BrandIconComponent = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M9 16V8l8.2 10.5M15 8v4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ReactMark: BrandIconComponent = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.4" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.4" />
    <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

const FlutterMark: BrandIconComponent = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M13.8 3L5 11.8l2.7 2.7L19.2 3h-5.4zM13.8 11.7l-4.6 4.6 4.6 4.7h5.4l-4.7-4.7 4.7-4.6h-5.4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const NodeJsMark: BrandIconComponent = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 2.5L20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9.5 14.2V9.8l5 4.4V9.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PythonMark: BrandIconComponent = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M11.8 3.5c-3 0-3.3 1.4-3.3 2.8v2.2h6v1H7.2c-2.2 0-3.7 1.4-3.7 3.7v1.6c0 2.1 1.4 3.4 3.4 3.4h1.6v-2.4c0-1.6 1.2-2.8 2.9-2.8h4.2c1.4 0 2.4-1 2.4-2.4V6.4c0-1.7-1.3-2.9-3.5-2.9h-2.7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M12.2 20.5c3 0 3.3-1.4 3.3-2.8v-2.2h-6v-1h7.3c2.2 0 3.7-1.4 3.7-3.7V9.2c0-2.1-1.4-3.4-3.4-3.4h-1.6v2.4c0 1.6-1.2 2.8-2.9 2.8H8.4c-1.4 0-2.4 1-2.4 2.4v4.2c0 1.7 1.3 2.9 3.5 2.9h2.7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const PostgresMark: BrandIconComponent = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.6" />
    <path d="M5 6.5v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V6.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M5 12v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V12" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const SupabaseMark: BrandIconComponent = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M13.2 3L4.8 13.8h6.7L10.8 21l8.4-10.8h-6.7L13.2 3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

const OpenAIMark: BrandIconComponent = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 3.2l7.6 4.4v8.8L12 20.8l-7.6-4.4V7.6L12 3.2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 7.2l4.2 2.4v4.8L12 16.8l-4.2-2.4V9.6L12 7.2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

interface StackEntry {
  name: string;
  slug: string;
  note: string;
  Mark: BrandIconComponent;
}

interface StackGroup {
  label: string;
  summary: string;
  items: StackEntry[];
}

const stackGroups: StackGroup[] = [
  {
    label: "Frontend & Mobile",
    summary: "Fast interfaces that score high in search and feel native on phones.",
    items: [
      {
        name: "Next.js",
        slug: "nextjs",
        note: "App Router, SSR & static delivery",
        Mark: NextJsMark,
      },
      {
        name: "React",
        slug: "react",
        note: "Maintainable UI systems",
        Mark: ReactMark,
      },
      {
        name: "Flutter",
        slug: "flutter",
        note: "Shared iOS & Android builds",
        Mark: FlutterMark,
      },
    ],
  },
  {
    label: "APIs & Databases",
    summary: "Typed services and relational schemas built to hold up under real load.",
    items: [
      {
        name: "Node.js",
        slug: "nodejs",
        note: "REST APIs, webhooks & queues",
        Mark: NodeJsMark,
      },
      {
        name: "Python",
        slug: "python",
        note: "FastAPI services & data jobs",
        Mark: PythonMark,
      },
      {
        name: "PostgreSQL",
        slug: "postgresql-development",
        note: "Relational ledgers & pgvector",
        Mark: PostgresMark,
      },
    ],
  },
  {
    label: "Cloud & AI",
    summary: "Row-level data isolation paired with practical AI workflows.",
    items: [
      {
        name: "Supabase",
        slug: "supabase-development",
        note: "Auth, RLS policies & realtime",
        Mark: SupabaseMark,
      },
      {
        name: "OpenAI API",
        slug: "openai-integration",
        note: "RAG search & tool calling",
        Mark: OpenAIMark,
      },
      {
        name: "AI Automation",
        slug: "ai-automation",
        note: "Voice agents & ops pipelines",
        Mark: ({ className }) => <Workflow className={className} />,
      },
    ],
  },
];

export const TechStackSection = () => {
  const [isArchOpen, setIsArchOpen] = useState(false);

  return (
    <section className="section-padding bg-background dark:bg-[#161616] border-t border-border/60 dark:border-white/[0.06] relative">
      <TechArchitectureModal
        isOpen={isArchOpen}
        onClose={() => setIsArchOpen(false)}
      />

      <div className="container-wide px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-5"
          >
            <span className="inline-block text-xs font-mono uppercase tracking-[0.18em] text-primary">
              Engineering Stack
            </span>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-foreground">
              Tools we trust in production.
            </h2>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-md">
              We prefer proven, readable software over passing hype—choosing technologies that keep client products fast to ship and easy for your team to maintain years later.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsArchOpen(true)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary border-b border-border hover:border-primary pb-1.5 transition-colors cursor-pointer group"
              >
                <span>Inspect system architecture blueprints</span>
                <ArrowRight className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* Right Discipline Matrix */}
          <div className="lg:col-span-7 divide-y divide-border/70 dark:divide-white/[0.08] border-y border-border/70 dark:border-white/[0.08]">
            {stackGroups.map((group, groupIndex) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: groupIndex * 0.06 }}
                className="py-7 sm:py-8 first:pt-6 last:pb-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 mb-5">
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground/90 font-semibold">
                    {group.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {group.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {group.items.map((tech) => {
                    const Mark = tech.Mark;
                    return (
                      <Link
                        key={tech.slug}
                        href={`/technology/${tech.slug}`}
                        className="group flex flex-col justify-between p-4 rounded-xl bg-card/50 dark:bg-[#1B1B1E] border border-border/70 dark:border-white/[0.08] hover:border-primary/50 hover:bg-card dark:hover:bg-[#202026] transition-colors duration-200"
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-foreground/85 group-hover:text-primary transition-colors">
                            <Mark className="w-5 h-5" />
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/60 opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-200" />
                        </div>

                        <div>
                          <p className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                            {tech.name}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                            {tech.note}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
