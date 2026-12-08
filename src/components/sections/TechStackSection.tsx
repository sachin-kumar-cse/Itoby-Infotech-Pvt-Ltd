"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Floating3DBubbles } from "@/components/ui/floating-3d-bubbles";
import { TechStack3DOrbit } from "@/components/ui/tech-stack-3d-orbit";
import { TechArchitectureModal } from "@/components/ui/tech-architecture-modal";
import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

type TechCategory = "Frontend" | "Backend" | "AI" | "Cloud";

interface TechItem {
  name: string;
  slug: string;
  category: TechCategory;
  role: string;
  spec: string;
  metric: string;
  icon: LucideIcon;
}

const techStack: TechItem[] = [
  {
    name: "Next.js 15",
    slug: "nextjs",
    category: "Frontend",
    role: "Edge SSR Framework",
    spec: "App Router · Server Actions · Streaming SSR",
    metric: "100 CWV",
    icon: Globe,
  },
  {
    name: "React 18",
    slug: "react",
    category: "Frontend",
    role: "Interactive UI Engine",
    spec: "Concurrent UI · Modular Design Systems",
    metric: "60 FPS",
    icon: Code2,
  },
  {
    name: "Flutter",
    slug: "flutter",
    category: "Frontend",
    role: "Native Cross-Platform",
    spec: "Single Codebase iOS & Android Apps",
    metric: "iOS + Android",
    icon: Smartphone,
  },
  {
    name: "Node.js",
    slug: "nodejs",
    category: "Backend",
    role: "API & Microservices",
    spec: "High-Concurrency REST & Webhook Runtimes",
    metric: "< 40ms API",
    icon: Server,
  },
  {
    name: "Python",
    slug: "python",
    category: "Backend",
    role: "AI & Data Pipelines",
    spec: "FastAPI Backends · ML Inference Services",
    metric: "Async ML",
    icon: Cpu,
  },
  {
    name: "PostgreSQL",
    slug: "postgresql-development",
    category: "Backend",
    role: "Relational Core DB",
    spec: "ACID Ledgers · pgvector Semantic Indexing",
    metric: "ACID + Vector",
    icon: Database,
  },
  {
    name: "Supabase",
    slug: "supabase-development",
    category: "Cloud",
    role: "Managed Cloud BaaS",
    spec: "Zero-Trust RLS · Realtime WebSockets · Auth",
    metric: "99.9% SLA",
    icon: Cloud,
  },
  {
    name: "OpenAI API",
    slug: "openai-integration",
    category: "AI",
    role: "LLM & Voice Engines",
    spec: "RAG Retrieval · Function Calling · Realtime Audio",
    metric: "Streaming AI",
    icon: Sparkles,
  },
  {
    name: "AI Automation",
    slug: "ai-automation",
    category: "AI",
    role: "Autonomous Workflows",
    spec: "Multi-Agent Pipelines · CRM & Ops Triggers",
    metric: "24/7 Agents",
    icon: Bot,
  },
];

interface PipelineLayer {
  step: string;
  title: string;
  category: TechCategory;
  stack: string;
  sla: string;
  icon: LucideIcon;
}

const architecturePipeline: PipelineLayer[] = [
  {
    step: "01",
    title: "Edge & Client",
    category: "Frontend",
    stack: "Next.js · React · Flutter",
    sla: "< 50ms TTFB",
    icon: Layers,
  },
  {
    step: "02",
    title: "AI Intelligence",
    category: "AI",
    stack: "OpenAI · RAG · Voice AI",
    sla: "Autonomous Ops",
    icon: Workflow,
  },
  {
    step: "03",
    title: "Core Runtimes",
    category: "Backend",
    stack: "Node.js · Python · PostgreSQL",
    sla: "ACID + Async",
    icon: Zap,
  },
  {
    step: "04",
    title: "Cloud Security",
    category: "Cloud",
    stack: "Supabase RLS · Edge CDN",
    sla: "Zero-Trust 99.9%",
    icon: ShieldCheck,
  },
];

const categoryBadgeStyles: Record<TechCategory, string> = {
  Frontend: "bg-primary/10 text-primary border-primary/25",
  Backend: "bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/25",
  AI: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25",
  Cloud: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
};

export const TechStackSection = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | TechCategory>("All");
  const [isArchOpen, setIsArchOpen] = useState(false);

  const categories: ("All" | TechCategory)[] = [
    "All",
    "Frontend",
    "Backend",
    "AI",
    "Cloud",
  ];

  const filteredTech =
    activeCategory === "All"
      ? techStack
      : techStack.filter((tech) => tech.category === activeCategory);

  return (
    <section className="section-padding bg-background dark:bg-[#161616] relative overflow-hidden">
      <div className="absolute inset-0 bg-card/15 pointer-events-none" />
      <TechArchitectureModal
        isOpen={isArchOpen}
        onClose={() => setIsArchOpen(false)}
      />
      <Floating3DBubbles count={16} />
      <TechStack3DOrbit />

      <div className="container-wide relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
            <span className="inline-flex items-center gap-2 text-primary font-semibold uppercase tracking-wider text-xs sm:text-sm">
              <Cpu className="w-3.5 h-3.5" />
              Production Stack Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-2.5 mb-3">
              Engineering <span className="gradient-text">Tech Stack</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed">
              Modular full-stack foundations engineered for sub-second speed, strict row-level security, and autonomous AI workflows.
            </p>
          </div>

          {/* Primary Blueprint CTA positioned prominently for fast inspection */}
          <div className="flex justify-center lg:justify-end shrink-0">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setIsArchOpen(true)}
              className="w-full sm:w-auto h-auto py-3 px-5 rounded-2xl gap-2.5 border-primary/40 bg-card/60 backdrop-blur-md text-primary hover:bg-primary hover:text-primary-foreground shadow-lg shadow-primary/10 text-xs sm:text-sm font-semibold transition-all duration-300"
            >
              <Activity className="w-4 h-4 shrink-0" />
              <span>Inspect System Architecture Blueprints</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Button>
          </div>
        </motion.div>

        {/* Interactive 4-Layer Architecture Pipeline Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8 sm:mb-10">
          {architecturePipeline.map((layer) => {
            const LayerIcon = layer.icon;
            const isLayerSelected = activeCategory === layer.category;
            return (
              <button
                key={layer.step}
                type="button"
                onClick={() =>
                  setActiveCategory(isLayerSelected ? "All" : layer.category)
                }
                className={`group text-left p-3.5 sm:p-4 rounded-2xl border backdrop-blur-xl transition-all duration-300 cursor-pointer ${
                  isLayerSelected
                    ? "bg-primary/10 border-primary/50 shadow-lg shadow-primary/10"
                    : "bg-card/60 dark:bg-[#1C1C1C]/80 border-border/70 dark:border-white/[0.08] hover:border-primary/35"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] font-bold text-primary tracking-wider">
                    LAYER {layer.step}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-secondary/80 text-muted-foreground border border-border/50">
                    {layer.sla}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary group-hover:scale-105 transition-transform">
                    <LayerIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-xs sm:text-sm text-foreground truncate">
                      {layer.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {layer.stack}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6 sm:mb-8">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 relative cursor-pointer ${
                activeCategory === category
                  ? "text-primary-foreground font-bold"
                  : "text-muted-foreground hover:text-foreground bg-card/50 border border-border/60"
              }`}
            >
              {activeCategory === category && (
                <motion.div
                  layoutId="activeTechTab"
                  className="absolute inset-0 bg-primary rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {category === "All" ? `All Stack (${techStack.length})` : category}
            </button>
          ))}
        </div>

        {/* Modern Tech Specification Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredTech.map((tech) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                  whileHover={{ y: -4 }}
                >
                  <Link
                    href={`/technology/${tech.slug}`}
                    className="group relative flex flex-col justify-between h-full p-5 sm:p-6 rounded-2xl bg-card/85 dark:bg-[#1C1C1C]/90 backdrop-blur-xl border border-border/80 dark:border-white/[0.08] hover:border-primary/50 hover:shadow-[0_18px_40px_hsl(var(--primary)/0.14)] transition-all duration-300 overflow-hidden"
                  >
                    {/* Subtle Corner Radial Spotlight on Hover */}
                    <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    {/* Top Row: Icon + Layer Badge + Arrow */}
                    <div className="flex items-start justify-between gap-3 mb-4 relative z-10">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shadow-sm">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display font-bold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors truncate">
                            {tech.name}
                          </h3>
                          <p className="text-xs font-medium text-muted-foreground truncate">
                            {tech.role}
                          </p>
                        </div>
                      </div>

                      <div className="w-8 h-8 rounded-full border border-border/70 dark:border-white/10 flex items-center justify-center text-muted-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:rotate-45 transition-all duration-300 shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Middle Spec Summary */}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4 relative z-10">
                      {tech.spec}
                    </p>

                    {/* Footer Telemetry Pill + Explore Label */}
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/50 dark:border-white/[0.06] relative z-10">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${categoryBadgeStyles[tech.category]}`}
                      >
                        {tech.category}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-foreground/80 group-hover:text-primary transition-colors">
                        {tech.metric}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
