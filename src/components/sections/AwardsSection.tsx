"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Code2, Award, ShieldCheck, CheckCircle2 } from "lucide-react";

interface StandardItem {
  id: string;
  num: string;
  label: string;
  title: string;
  description: string;
  tag: string;
  accentBar: string;
  icon: typeof Layers;
}

const standards: StandardItem[] = [
  {
    id: "step-1",
    num: "01",
    label: "Cloud Architecture",
    title: "Enterprise Cloud & Productivity",
    description:
      "Modern workplace engineering delivering scalable cloud deployments, Microsoft 365 tenant migrations, and multi-region infrastructure.",
    tag: "Cloud & Productivity",
    accentBar: "from-primary via-primary/60 to-transparent",
    icon: Layers,
  },
  {
    id: "step-2",
    num: "02",
    label: "Full-Stack",
    title: "Full-Stack Engineering",
    description:
      "Modern web and application architecture engineered with Next.js 15, React, TypeScript, and high-performance Node.js backend microservices.",
    tag: "Modern Standards",
    accentBar: "from-indigo-500 via-primary/60 to-transparent",
    icon: Code2,
  },
  {
    id: "step-3",
    num: "03",
    label: "Agile SDLC",
    title: "Agile Methodology",
    description:
      "Requirement-driven sprints with structured milestone tracking, regular client demos, and transparent delivery with zero surprises at launch.",
    tag: "Sprint Delivery",
    accentBar: "from-sky-500 via-primary/60 to-transparent",
    icon: Award,
  },
  {
    id: "step-4",
    num: "04",
    label: "Security",
    title: "Enterprise Security",
    description:
      "Comprehensive code security audits, OWASP-aligned engineering standards, zero-trust architecture, and secure end-to-end data encryption.",
    tag: "Quality Assured",
    accentBar: "from-emerald-500 via-primary/60 to-transparent",
    icon: ShieldCheck,
  },
  {
    id: "step-5",
    num: "05",
    label: "Reliability",
    title: "Production Reliability",
    description:
      "Automated testing pipelines, cross-device QA validation, and resilient multi-region cloud hosting engineered for 99.9% uptime SLA.",
    tag: "99.9% Uptime SLA",
    accentBar: "from-primary via-indigo-500/60 to-transparent",
    icon: CheckCircle2,
  },
];

export const AwardsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="partner-standards"
      className="section-padding relative overflow-hidden bg-background dark:bg-[#161616] transition-colors duration-300"
    >
      <div className="container-wide relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 lg:mb-14"
        >
          <div>
            <span className="text-primary font-semibold uppercase tracking-wider text-xs sm:text-sm">
              Verified Capabilities &amp; Standards
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 text-foreground">
              Enterprise Excellence &amp;{" "}
              <span className="gradient-text">Engineering Standards</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base max-w-md leading-relaxed">
            Itoby Infotech engineers enterprise software, cloud infrastructure, and custom digital platforms following industry-standard development practices.
          </p>
        </motion.div>

        {/* Desktop Horizontal Expanding Accordion (lg+) */}
        <div className="hidden lg:flex flex-row gap-3 h-[480px] xl:h-[520px] w-full">
          {standards.map((item, index) => {
            const isActive = activeIndex === index;
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                layout
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                style={{
                  flex: isActive ? 3.4 : 1,
                }}
                transition={{
                  flex: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                  layout: { duration: 0.55, ease: [0.25, 1, 0.5, 1] },
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-[28px] xl:rounded-[32px] select-none transition-all duration-300 min-w-0 border ${
                  isActive
                    ? "bg-[#EEF3FF] dark:bg-[#192132] border-primary/40 shadow-xl shadow-primary/10"
                    : "bg-card dark:bg-[#1C1C1C] border-border/80 dark:border-white/[0.08] hover:border-primary/30 shadow-sm hover:shadow-lg"
                }`}
              >
                {/* Top Executive Accent Bar */}
                <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${item.accentBar} ${isActive ? "opacity-100" : "opacity-40 group-hover:opacity-80"} transition-opacity`} />

                {/* Big Number at Top Left */}
                <span className={`absolute top-7 left-7 font-serif text-5xl xl:text-6xl font-bold tracking-tight leading-none pointer-events-none transition-colors ${isActive ? "text-primary" : "text-foreground/30 group-hover:text-foreground/60"}`}>
                  {item.num}
                </span>

                {/* Collapsed State: Vertical Sideways Label */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 0 : 1,
                    scale: isActive ? 0.9 : 1,
                  }}
                  transition={{ duration: 0.25 }}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none flex items-center justify-center"
                >
                  <p
                    className="font-display font-semibold text-xl xl:text-2xl text-foreground/80 tracking-tight whitespace-nowrap"
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                    }}
                  >
                    {item.label}
                  </p>
                </motion.div>

                {/* Expanded State: Body Content */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.4, delay: 0.18, ease: "easeOut" }}
                      className="absolute bottom-0 left-0 w-full max-w-[440px] p-8 xl:p-9 z-10 flex flex-col justify-end"
                    >
                      <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center mb-4">
                        <Icon size={22} className="text-primary" />
                      </div>
                      <h3 className="font-display text-2xl xl:text-3xl font-bold text-foreground tracking-tight mb-3">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm xl:text-[15px] leading-relaxed mb-5">
                        {item.description}
                      </p>
                      <div>
                        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold border border-primary/30 text-primary bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                          {item.tag}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile & Tablet Interactive Accordion (< lg) */}
        <div className="flex lg:hidden flex-col gap-3.5">
          {standards.map((item, index) => {
            const isActive = activeIndex === index;
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                layout
                onClick={() => setActiveIndex(index)}
                className={`relative rounded-[24px] overflow-hidden p-6 cursor-pointer select-none border transition-all duration-300 ${
                  isActive
                    ? "bg-[#EEF3FF] dark:bg-[#192132] border-primary/40 shadow-lg shadow-primary/10"
                    : "bg-card dark:bg-[#1C1C1C] border-border/80 dark:border-white/[0.08] shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`font-serif text-3xl font-bold shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                      {item.num}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-foreground leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-primary" />
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden pt-4"
                    >
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold border border-primary/30 text-primary bg-primary/10">
                        {item.tag}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
