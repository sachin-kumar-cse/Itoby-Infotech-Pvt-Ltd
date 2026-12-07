"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, Gauge, CheckCircle2, ArrowRight, ShieldCheck, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SiteAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const auditAreas = [
  { id: "cwv", label: "Core Web Vitals (LCP, INP, CLS)" },
  { id: "mobile", label: "Mobile Responsiveness & Touch UX" },
  { id: "seo", label: "Technical SEO, Sitemap & JSON-LD Schema" },
  { id: "security", label: "Security Headers, HTTPS & RLS Policies" },
];

export const SiteAuditModal = ({ isOpen, onClose }: SiteAuditModalProps) => {
  const router = useRouter();
  const [urlInput, setUrlInput] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>(["cwv", "seo"]);

  const toggleArea = (id: string) => {
    setSelectedAreas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRequestReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    let formattedUrl = urlInput.trim();
    if (!formattedUrl.startsWith("http://") && !formattedUrl.startsWith("https://")) {
      formattedUrl = `https://${formattedUrl}`;
    }

    onClose();
    router.push(`/request-quote?plan=starter&url=${encodeURIComponent(formattedUrl)}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/85 backdrop-blur-xl"
          />

          {/* Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            className="relative z-10 w-full max-w-2xl bg-card border border-border/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between p-4 px-6 border-b border-border/60 bg-muted/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Gauge className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground text-base sm:text-lg leading-tight">
                    Technical Website Architecture Review
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Request a manual engineering &amp; SEO review from our team
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Input Section */}
            <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar space-y-6">
              <form onSubmit={handleRequestReview} className="space-y-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Your Website Domain
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Enter your website URL (e.g. mycompany.com)"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      className="pl-10 rounded-2xl h-12 text-sm bg-background border-border/60"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-2">
                    Focus Areas for Engineering Audit
                  </label>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {auditAreas.map((area) => {
                      const active = selectedAreas.includes(area.id);
                      return (
                        <button
                          key={area.id}
                          type="button"
                          onClick={() => toggleArea(area.id)}
                          className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2.5 transition-all ${
                            active
                              ? "border-primary bg-primary/10 text-foreground"
                              : "border-border/60 bg-background/60 text-muted-foreground hover:border-primary/40"
                          }`}
                        >
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${
                              active ? "text-primary" : "text-muted-foreground/40"
                            }`}
                          />
                          <span>{area.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-secondary/40 border border-border/50 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Instead of automated guesswork, our Next.js &amp; SEO engineers inspect your real Lighthouse traces, bundle size, and structured metadata manually and reply within 24 hours.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    type="submit"
                    disabled={!urlInput.trim()}
                    className="flex-1 rounded-2xl h-11 gap-2 text-xs font-bold shadow-lg shadow-primary/20"
                  >
                    Request Free Engineering Review <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-2xl h-11 gap-2 text-xs font-semibold"
                    onClick={() => {
                      onClose();
                      router.push("/resources/technical-seo-checklist-2026");
                    }}
                  >
                    <BookOpen className="w-4 h-4" /> View SEO Checklist
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
