"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import {
  Clock,
  Code2,
  Trophy,
  Globe,
  Users,
  ShieldCheck,
  Sparkles,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

// Exact company overview & core capabilities content preserved with 100% fidelity
const capabilitiesData = [
  {
    icon: Clock,
    display: "2017",
    label: "Established",
    description: "Incorporated in India",
    category: "Foundation & History",
    rating: "7+ Years Experience",
    badge: "Regd. 2017",
  },
  {
    icon: Code2,
    display: "Full-Stack",
    label: "Core Capabilities",
    description: "Web, SaaS & Mobile Apps",
    category: "Software Engineering",
    rating: "Enterprise Grade Stack",
    badge: "Full-Stack SDLC",
  },
  {
    icon: Trophy,
    display: "Agile",
    label: "Delivery Model",
    description: "Sprint-Based Engineering",
    category: "Agile Methodology",
    rating: "Requirement-Driven",
    badge: "100% Sprint Delivery",
  },
  {
    icon: Globe,
    display: "Global",
    label: "Client Services",
    description: "Serving India & USA",
    category: "International Delivery",
    rating: "Cross-Border Delivery",
    badge: "India & USA Clients",
  },
  {
    icon: Users,
    display: "Dedicated",
    label: "Technical Support",
    description: "Post-Launch Maintenance",
    category: "SLA Infrastructure",
    rating: "24/7 SLA Monitoring",
    badge: "12-Month Support",
  },
  {
    icon: ShieldCheck,
    display: "Enterprise",
    label: "Security & Standards",
    description: "NDA Protected Codebases",
    category: "Confidentiality & IP",
    rating: "Zero Data Leak Policy",
    badge: "SOC-Ready Security",
  },
  {
    icon: Sparkles,
    display: "AI & SaaS",
    label: "Proprietary Products",
    description: "IIPL Billing, Lead & CRM",
    category: "In-House SaaS Lab",
    rating: "Production AI Engines",
    badge: "5+ Live SaaS Systems",
  },
  {
    icon: Cpu,
    display: "Cloud Native",
    label: "Infrastructure",
    description: "AWS, Azure & Supabase",
    category: "Cloud Architecture",
    rating: "High-Availability SLAs",
    badge: "99.9% Uptime SLA",
  },
];

export const StatsCounterSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isSectionInView = useInView(sectionRef, { once: false, amount: 0.1 });

  const [containerWidth, setContainerWidth] = useState(1200);

  // High-performance animation state in refs for 60/120fps GPU updates with ZERO React re-renders
  const xOffsetRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const currentSpeedRef = useRef(0.42); // base glide speed px/frame (~25px/sec)
  const cardElementsRef = useRef<(HTMLDivElement | null)[]>([]);

  const cardWidth = 264; // Card width in px
  const cardGap = 28; // Spacing in px
  const cardStride = cardWidth + cardGap; // 292px
  const count = capabilitiesData.length;
  const loopPeriod = count * cardStride; // 2336px

  // Triple repeat for seamless wrap-around without pops or jumps
  const allCards = [...capabilitiesData, ...capabilitiesData, ...capabilitiesData];
  const totalCards = allCards.length;

  // Track exact container width with ResizeObserver for pixel-perfect rope matching
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setContainerWidth(el.offsetWidth);
    };
    updateWidth();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Curve geometry parameters:
  // baseY: wire height at screen edges
  // dip: downward sag at screen center
  const baseY = 24;
  const dip = 60;
  const ropeAnchorOffset = 20; // exact distance (px) from card top border up to rope centerline

  // Update card positions, Y elevation, and rotation to be 100% mathematically attached to the wire
  // with natural physical pendulum sway ("hilte hue" motion)
  const updateCardPositions = useCallback((time: number) => {
    const width = containerWidth || 1200;
    const centerX = width / 2;
    const currentOffset = xOffsetRef.current;
    const activeVelocity = isDraggingRef.current
      ? velocityRef.current
      : (velocityRef.current - currentSpeedRef.current);

    for (let i = 0; i < totalCards; i++) {
      const el = cardElementsRef.current[i];
      if (!el) continue;

      // Base linear X position
      const basePos = i * cardStride;
      let curX = (basePos + currentOffset) % (totalCards * cardStride);
      if (curX < -cardStride * 2) curX += totalCards * cardStride;

      // Card center relative to screen center; SVG wire spans [-80, width + 80]
      const cardCenter = curX + cardWidth / 2;
      const distFromCenter = cardCenter - centerX;
      const halfSpan = width / 2 + 80;
      const u = distFromCenter / halfSpan;

      // EXACT PARABOLIC WIRE HEIGHT AT THIS X:
      // Y(x) = baseY + dip * (1 - u^2) for SVG Q(centerX, baseY + 2*dip) spanning [-80, width + 80]
      // Card top sits ropeAnchorOffset (20px) below the wire so the hook ring wraps straight onto the wire at Y_wire:
      const clampedU = Math.max(-1, Math.min(1, u));
      const wireY = baseY + dip * (1 - clampedU * clampedU);
      const cardY = wireY + ropeAnchorOffset;

      // NATURAL GRAVITY-ANCHORED PENDULUM TILT:
      // A card suspended on a ring hangs nearly vertical under gravity, with subtle ring slide along slope,
      // organic gentle sway, and inertial tilt from horizontal velocity.
      const slope = -(2 * dip / halfSpan) * clampedU;
      const slopeFollow = Math.atan(slope) * (180 / Math.PI) * 0.25;

      const swayFrequency = 2.4;
      const isHovered = isHoveredRef.current;
      const swayAmplitude = isHovered ? 0.9 : 2.6;
      const phase = i * 0.85;
      const pendulumSway = Math.sin(time * swayFrequency + phase) * swayAmplitude;

      // Inertia drag tilt when sliding along the wire
      const velocityTilt = Math.max(-5, Math.min(5, activeVelocity * 1.4));

      // Combined total rotation around exact rope contact pivot (50%, -20px)
      const totalRotation = slopeFollow + pendulumSway + velocityTilt;

      // Gentle depth scale emphasis near center
      const scale = Math.max(0.95, 1 - 0.05 * Math.min(1, Math.abs(u)));

      // GPU-accelerated transform with rope saddle point as exact rotation & scale pivot
      el.style.transform = `translate3d(${curX.toFixed(2)}px, ${cardY.toFixed(2)}px, 0) rotate(${totalRotation.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = Math.abs(u) > 1.35 ? "0.2" : "1";
    }
  }, [containerWidth, totalCards, cardStride, cardWidth, baseY, dip, ropeAnchorOffset]);

  // Main high-precision RAF loop — pauses completely when scrolled off-screen or tab hidden
  useEffect(() => {
    updateCardPositions(performance.now() * 0.001);
    if (!isSectionInView) return;

    let animationFrameId = 0;
    let lastTime = performance.now();
    const targetAutoSpeed = 0.95; // increased speed for a lively, engaging glide

    const tick = (now: number) => {
      if (document.hidden) {
        animationFrameId = 0;
        return;
      }
      const delta = Math.min(34, now - lastTime);
      lastTime = now;
      const frameScale = delta / 16.67;
      const timeInSec = now * 0.001;

      if (!isDraggingRef.current) {
        // Smoothly decay any swipe/flick momentum
        if (Math.abs(velocityRef.current) > 0.08) {
          xOffsetRef.current += velocityRef.current * frameScale;
          velocityRef.current *= 0.94; // natural friction
        } else {
          velocityRef.current = 0;
          // Smoothly ease speed to 0 when hovered, or back to targetAutoSpeed
          const desiredSpeed = isHoveredRef.current ? 0 : targetAutoSpeed;
          currentSpeedRef.current += (desiredSpeed - currentSpeedRef.current) * 0.08;

          xOffsetRef.current -= currentSpeedRef.current * frameScale;
        }

        // Invisible wrap-around by single loopPeriod (8 cards)
        if (xOffsetRef.current <= -loopPeriod) {
          xOffsetRef.current += loopPeriod;
        } else if (xOffsetRef.current > 0) {
          xOffsetRef.current -= loopPeriod;
        }
      }

      updateCardPositions(timeInSec);
      animationFrameId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (!document.hidden && !animationFrameId) {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    animationFrameId = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isSectionInView, loopPeriod, updateCardPositions]);

  // Pointer drag interactions with velocity tracking & pointer capture
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    velocityRef.current = 0;
    lastPointerXRef.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on unsupported devices
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;
    xOffsetRef.current += deltaX;
    velocityRef.current = deltaX; // store velocity for momentum flick
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore pointer release errors on unsupported devices
    }
  };

  // Step controls (Left / Right buttons) with smooth momentum nudge
  const handleStep = (direction: "left" | "right") => {
    velocityRef.current = direction === "left" ? 14 : -14;
  };

  // SVG Bezier wire path: perfectly matches Y(x) = baseY + dip * (1 - u^2)
  const curveCenterX = containerWidth / 2;
  const wirePath = `M -80 ${baseY} Q ${curveCenterX} ${baseY + 2 * dip} ${containerWidth + 80} ${baseY}`;

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 relative overflow-hidden bg-background text-foreground transition-colors duration-300"
    >
      {/* Subtle Dot Grid Background */}
      <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.07] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Soft Ambient Radial Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Container: Exact content preserved with 100% fidelity */}
      <div className="container-wide relative z-20 mb-12 sm:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary font-semibold uppercase tracking-wider text-xs mb-4 shadow-sm">
            Established in 2017
          </span>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Company Overview & <span className="gradient-text">Core Capabilities</span>
          </h2>

          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Itoby Infotech Private Limited is an India-based technology and software development company incorporated in 2017.
          </p>

          {/* Carousel Step Controls */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <button
              onClick={() => handleStep("left")}
              aria-label="Previous capability"
              className="w-9 h-9 rounded-full bg-card border border-border/80 hover:border-primary text-foreground flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase px-2">
              Drag or swipe along the curve
            </span>

            <button
              onClick={() => handleStep("right")}
              aria-label="Next capability"
              className="w-9 h-9 rounded-full bg-card border border-border/80 hover:border-primary text-foreground flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* =========================================================================
          CURVED SUSPENDED CAROUSEL STAGE
         ========================================================================= */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          isDraggingRef.current = false;
        }}
        className="relative w-full h-[435px] select-none cursor-grab active:cursor-grabbing overflow-hidden"
      >
        {/* Curved Hanging Rope / Tension Cable (SVG Arc): Exact mathematical match to hook contact */}
        <div className="absolute top-0 left-0 right-0 w-full h-[140px] pointer-events-none z-20 overflow-visible">
          <svg
            className="w-full h-full overflow-visible"
            viewBox={`0 0 ${containerWidth} 140`}
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="wire-glow-filter" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <linearGradient id="hanging-wire-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.45" />
                <stop offset="25%" stopColor="hsl(var(--glow-secondary))" stopOpacity="0.9" />
                <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
                <stop offset="75%" stopColor="hsl(var(--glow-secondary))" stopOpacity="0.9" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.45" />
              </linearGradient>
            </defs>

            {/* Realistic drop shadow directly under the braided rope */}
            <path
              d={wirePath}
              transform="translate(0, 4)"
              fill="none"
              stroke="rgba(0,0,0,0.35)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Soft outer tension glow */}
            <path
              d={wirePath}
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="6"
              strokeOpacity="0.18"
              filter="url(#wire-glow-filter)"
            />

            {/* Tactile matte core cord */}
            <path
              d={wirePath}
              fill="none"
              stroke="url(#hanging-wire-gradient)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Subtle braided cable texture weave along the cord */}
            <path
              d={wirePath}
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Carousel Cards Track */}
        <div className="relative w-full h-full pointer-events-none z-10">
          {allCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={`${card.label}-${idx}`}
                ref={(el) => {
                  cardElementsRef.current[idx] = el;
                }}
                className="absolute top-0 left-0 will-change-transform pointer-events-auto transform-gpu select-none"
                style={{
                  width: `${cardWidth}px`,
                  transformOrigin: "50% -20px", // Pivot point sits EXACTLY on the rope saddle centerline
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              >
                {/* Realistic Metallic Rope Carabiner & Lanyard Clasp Assembly
                    - Top hook saddle center sits at -20px above card top (= exact Y_wire)
                    - Open upper loop + small clasp latch wraps cleanly over the rope without slicing/hiding it
                    - Bottom anodized clamp grips directly into the card's slotted badge hole */}
                <div className="absolute -top-[28px] left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center">
                  {/* Top Ring / Saddle sitting at -20px (h-4 = 16px, center = -28 + 8 = -20px) */}
                  <div className="relative w-5 h-4 rounded-full border-[2.5px] border-primary/90 dark:border-white/80 bg-transparent shadow-[0_2px_6px_rgba(0,0,0,0.45)] flex items-center justify-center">
                    {/* Small front clasp gate pinching the rope */}
                    <div className="w-2.5 h-1.5 rounded-full bg-gradient-to-b from-white to-slate-300 dark:from-slate-200 dark:to-slate-500 shadow-sm" />
                  </div>

                  {/* Narrow brushed metallic swivel neck */}
                  <div className="w-2 h-2.5 -mt-[2px] bg-gradient-to-r from-slate-500 via-slate-200 to-slate-500 dark:from-neutral-600 dark:via-neutral-300 dark:to-neutral-600 rounded-sm shadow-sm" />

                  {/* Badge Clamp Jaw gripping straight into the card top slot */}
                  <div className="w-9 h-[13px] -mt-[1px] rounded-b-md rounded-t-[2px] bg-gradient-to-b from-primary via-primary to-primary/85 border border-primary/50 shadow-[0_3px_8px_rgba(0,0,0,0.35)] flex items-center justify-center">
                    <div className="w-4 h-0.5 rounded-full bg-primary-foreground/55" />
                  </div>
                </div>

                {/* Card Body: Punched lanyard slot cutout at top + clamped cleanly under jaw */}
                <div className="relative w-full min-h-[300px] rounded-[24px] bg-card/95 dark:bg-[#1a1a1a] border border-border/80 dark:border-white/10 pt-8 pb-6 px-6 flex flex-col items-center justify-between text-center shadow-[0_15px_35px_rgba(0,0,0,0.06)] dark:shadow-[0_25px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl transition-shadow duration-300 hover:shadow-2xl hover:border-primary/50 dark:hover:border-primary/50 group">
                  {/* Punched Badge Slot Cutout on top edge of card */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-background/90 dark:bg-black/70 border border-border/60 dark:border-white/15 shadow-inner pointer-events-none" />
                  {/* Subtle Card Glare Highlight */}
                  <div className="absolute inset-0 rounded-[24px] bg-gradient-to-b from-white/10 dark:from-white/[0.04] to-transparent pointer-events-none" />

                  {/* Top: Large Brand Icon Container */}
                  <div className="relative z-10 w-16 h-16 rounded-2xl bg-primary/10 dark:bg-white/[0.06] border border-primary/20 dark:border-white/10 flex items-center justify-center mb-2 group-hover:scale-110 group-hover:bg-primary/15 transition-all duration-300 shadow-sm">
                    <Icon className="text-primary w-8 h-8 group-hover:rotate-6 transition-transform duration-300" />
                  </div>

                  {/* Middle: Display & Labels */}
                  <div className="relative z-10 space-y-1.5 my-auto">
                    <p className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight group-hover:text-primary transition-colors">
                      {card.display}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-foreground/90 uppercase tracking-wider">
                      {card.label}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-1 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom: SaaSHub Style Star Rating Pill */}
                  <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 shadow-sm">
                    <Star size={11} className="fill-emerald-500 text-emerald-500" />
                    <span>4.9/5</span>
                    <span className="opacity-40">·</span>
                    <span className="truncate max-w-[130px]">{card.rating}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
