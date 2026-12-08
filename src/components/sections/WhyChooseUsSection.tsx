"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

export const WhyChooseUsSection = () => {
  return (
    <section id="why-choose-us" className="section-padding relative overflow-hidden bg-background dark:bg-[#161616] transition-colors duration-300">
      <div className="container-wide relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14 lg:mb-20"
        >
          <span className="text-primary font-semibold uppercase tracking-wider text-xs sm:text-sm">
            Our Strategic Advantage
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-5">
            Engineered for Digital{" "}
            <span className="gradient-text">Success &amp; Growth</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            We merge technical software engineering with conversion-focused design to deliver
            custom digital products that rank higher, engage audiences, and drive real business growth.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {/* Card 1: AI-powered solutions (Top Left - Spans 2 Columns) */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group relative md:col-span-2 lg:col-span-2 min-h-[460px] sm:min-h-[480px] lg:h-[500px] rounded-[32px] sm:rounded-[38px] p-8 sm:p-10 lg:p-12 bg-[#F4F6F8] dark:bg-[#1C1C1C] border border-neutral-200/80 dark:border-white/[0.08] flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500"
          >
            {/* 3D Robot Head Illustration */}
            <div className="absolute -right-20 top-1/3 -translate-y-1/2 w-[230px] opacity-65 sm:opacity-100 sm:-right-4 sm:top-1/2 sm:w-[380px] lg:right-0 lg:w-[460px] pointer-events-none select-none z-0">
              <motion.img
                src="/images/services/service-ai.webp"
                alt="AI-powered solutions"
                className="w-full h-auto object-contain transform group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>

            {/* Protective Mobile Readability Scrim */}
            <div className="sm:hidden absolute inset-0 bg-gradient-to-r from-[#F4F6F8] via-[#F4F6F8]/80 to-transparent dark:from-[#1C1C1C] dark:via-[#1C1C1C]/80 dark:to-transparent z-[1] pointer-events-none" />

            {/* Title */}
            <div className="relative z-10">
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-900 dark:text-white leading-[1.15]">
                AI-powered<br />solutions
              </h3>
            </div>

            {/* Tags & Description */}
            <div className="relative z-10 max-w-md mt-auto pt-8">
              <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-5 sm:mb-6">
                {["LLM Agents", "RAG Pipelines", "Workflow AI", "Automation", "Predictive ML"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wide border border-neutral-400/50 dark:border-white/20 text-neutral-800 dark:text-white/90 bg-neutral-200/40 dark:bg-white/5 backdrop-blur-sm group-hover:border-neutral-900/60 dark:group-hover:border-white/40 hover:!bg-neutral-900 hover:!text-white dark:hover:!bg-white dark:hover:!text-black transition-all duration-300 cursor-default select-none"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-[15px] leading-relaxed">
                Intelligent automation, predictive analytics, and machine learning-driven applications.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Fintech (Top Right - Executive Sapphire Tint) */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group relative col-span-1 md:col-span-1 lg:col-span-1 min-h-[460px] sm:min-h-[480px] lg:h-[500px] rounded-[32px] sm:rounded-[38px] p-8 sm:p-10 lg:p-12 bg-[#EEF3FF] dark:bg-[#182136] border border-primary/20 dark:border-primary/25 flex flex-col justify-end overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/15 transition-all duration-500"
          >
            {/* 3D Geodesic Sphere Illustration */}
            <div className="absolute -top-14 -right-12 sm:-top-16 sm:-right-10 w-[240px] sm:w-[280px] lg:w-[310px] pointer-events-none select-none z-0">
              <motion.img
                src="/images/services/service-fintech.webp"
                alt="Fintech"
                animate={{ y: [-7, 7, -7] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 mt-auto pt-24">
              <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-neutral-900 dark:text-white leading-tight mb-5">
                Fintech
              </h3>

              <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-5 sm:mb-6">
                {["Billing ERP", "GST Ledgers", "Payment APIs"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wide border border-primary/25 dark:border-primary/35 text-primary dark:text-white/90 bg-primary/10 dark:bg-primary/15 hover:!bg-primary hover:!text-primary-foreground hover:!border-primary transition-all duration-300 cursor-default select-none"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-neutral-600 dark:text-neutral-300 text-sm sm:text-[15px] leading-relaxed">
                Innovative financial solutions, from digital banking to payment processing and investment platforms.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Blockchain (Bottom Left - Brand Primary Accent) */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group relative col-span-1 md:col-span-1 lg:col-span-1 min-h-[460px] sm:min-h-[480px] lg:h-[500px] rounded-[32px] sm:rounded-[38px] p-8 sm:p-10 lg:p-12 bg-primary border border-primary/40 flex flex-col justify-start overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/25 transition-all duration-500"
          >
            {/* Top Content */}
            <div className="relative z-10">
              <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-primary-foreground leading-tight mb-5">
                Blockchain
              </h3>

              <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-5 sm:mb-6">
                {["Smart Contracts", "Web3 Auth", "Audit Trails"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wide border border-primary-foreground/35 text-primary-foreground bg-primary-foreground/10 hover:!bg-primary-foreground hover:!text-primary hover:!border-primary-foreground transition-all duration-300 cursor-default select-none"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-primary-foreground/90 text-sm sm:text-[15px] leading-relaxed">
                Secure and transparent decentralized applications, including smart contracts and cryptocurrencies.
              </p>
            </div>

            {/* 3D Network Node Sphere Illustration (Bottom Anchored) */}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-24 sm:-bottom-28 w-[270px] sm:w-[310px] pointer-events-none select-none z-0">
              <motion.img
                src="/images/services/service-blockchain.webp"
                alt="Blockchain"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Card 4: Cybersecurity (Bottom Center - Adaptive Theme Surface) */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group relative col-span-1 md:col-span-1 lg:col-span-1 min-h-[460px] sm:min-h-[480px] lg:h-[500px] rounded-[32px] sm:rounded-[38px] p-8 sm:p-10 lg:p-12 bg-[#F4F6F8] dark:bg-[#1C1C1C] border border-neutral-200/80 dark:border-white/[0.08] flex flex-col justify-start overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500"
          >
            {/* Top Content */}
            <div className="relative z-10">
              <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-neutral-900 dark:text-white leading-tight mb-5">
                Cybersecurity
              </h3>

              <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-5 sm:mb-6">
                {["Zero-Trust Auth", "OWASP Audits", "Encryption"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wide border border-neutral-400/50 dark:border-white/20 text-neutral-800 dark:text-white/90 bg-neutral-200/40 dark:bg-white/5 backdrop-blur-sm group-hover:border-neutral-900/60 dark:group-hover:border-white/40 hover:!bg-neutral-900 hover:!text-white dark:hover:!bg-white dark:hover:!text-black transition-all duration-300 cursor-default select-none"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-[15px] leading-relaxed">
                Advanced threat detection, encryption solutions, and secure data protection.
              </p>
            </div>

            {/* 3D Metallic Shield Illustration (Bottom Anchored) */}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-20 sm:-bottom-24 w-[250px] sm:w-[290px] pointer-events-none select-none z-0">
              <motion.img
                src="/images/services/service-cybersecurity.webp"
                alt="Cybersecurity"
                className="w-full h-auto object-contain transform group-hover:-translate-y-2 group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Card 5: Gaming (Bottom Right - Dark Tint) */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group relative col-span-1 md:col-span-1 lg:col-span-1 min-h-[460px] sm:min-h-[480px] lg:h-[500px] rounded-[32px] sm:rounded-[38px] p-8 sm:p-10 lg:p-12 bg-[#F4F6F8] dark:bg-[#1C1C1C] border border-neutral-200/80 dark:border-white/[0.08] flex flex-col justify-end overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500"
          >
            {/* 3D Graphics Card / GPU Illustration (Top Anchored) */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-16 sm:-top-20 w-[270px] sm:w-[310px] pointer-events-none select-none z-0">
              <motion.img
                src="/images/services/service-gaming.webp"
                alt="Gaming"
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 mt-auto pt-28">
              <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-neutral-900 dark:text-white leading-tight mb-5">
                Gaming
              </h3>

              <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-5 sm:mb-6">
                {["3D WebGL", "Multiplayer", "Optimization"].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wide border border-neutral-400/50 dark:border-white/20 text-neutral-800 dark:text-white/90 bg-neutral-200/40 dark:bg-white/5 backdrop-blur-sm group-hover:border-neutral-900/60 dark:group-hover:border-white/40 hover:!bg-neutral-900 hover:!text-white dark:hover:!bg-white dark:hover:!text-black transition-all duration-300 cursor-default select-none"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-neutral-600 dark:text-neutral-400 text-sm sm:text-[15px] leading-relaxed">
                Immersive experiences, multiplayer platforms, and game engine development.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
