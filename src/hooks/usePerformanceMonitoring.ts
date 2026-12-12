"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

interface PerformanceMetric {
  name: string;
  value: number;
  rating: "good" | "needs-improvement" | "poor";
}

const isDev = process.env.NODE_ENV !== "production";

const getRating = (name: string, value: number): PerformanceMetric["rating"] => {
  const thresholds: Record<string, [number, number]> = {
    LCP: [2500, 4000],
    FID: [100, 300],
    CLS: [0.1, 0.25],
    FCP: [1800, 3000],
    TTFB: [800, 1800],
    INP: [200, 500],
  };
  const [good, poor] = thresholds[name] || [1000, 3000];
  if (value <= good) return "good";
  if (value <= poor) return "needs-improvement";
  return "poor";
};

const reportToGA = (metric: PerformanceMetric) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "web_vitals", {
      event_category: "Web Vitals",
      event_label: metric.name,
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      non_interaction: true,
      metric_rating: metric.rating,
    });
  }
};

const observePaint = (entryName: string, metricName: string): PerformanceObserver | null => {
  if (typeof PerformanceObserver === "undefined") return null;

  try {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.name === entryName) {
          const value = entry.startTime;
          const rating = getRating(metricName, value);
          const metric = { name: metricName, value, rating };

          if (isDev) {
            console.log(`[Perf] ${metricName}: ${Math.round(value)}ms (${rating})`);
          }
          reportToGA(metric);
        }
      });
    });

    observer.observe({ type: "paint", buffered: true });
    return observer;
  } catch {
    return null;
  }
};

export const usePerformanceMonitoring = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const observers: PerformanceObserver[] = [];

    // Observe Paint Timing (FCP)
    const paintObserver = observePaint("first-contentful-paint", "FCP");
    if (paintObserver) observers.push(paintObserver);

    let clsValue = 0;
    let clsReported = false;
    const reportCls = () => {
      if (clsReported) return;
      clsReported = true;
      const rating = getRating("CLS", clsValue);
      const metric = { name: "CLS", value: clsValue, rating };
      if (isDev) {
        console.log(`[Perf] CLS: ${clsValue.toFixed(3)} (${rating})`);
      }
      reportToGA(metric);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        reportCls();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Observe LCP
    if (typeof PerformanceObserver !== "undefined") {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          if (lastEntry) {
            const value = lastEntry.startTime;
            const rating = getRating("LCP", value);
            const metric = { name: "LCP", value, rating };

            if (isDev) {
              console.log(`[Perf] LCP: ${Math.round(value)}ms (${rating})`);
            }
            reportToGA(metric);
          }
        });
        lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
        observers.push(lcpObserver);
      } catch {
        // LCP observer not supported
      }

      // Observe CLS (accumulated cleanly and reported on page hide/unmount)
      try {
        const clsObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            const layoutShift = entry as PerformanceEntry & { hadRecentInput?: boolean; value?: number };
            if (!layoutShift.hadRecentInput && typeof layoutShift.value === "number") {
              clsValue += layoutShift.value;
            }
          });
        });
        clsObserver.observe({ type: "layout-shift", buffered: true });
        observers.push(clsObserver);
      } catch {
        // Layout-shift observer not supported
      }

      // Observe INP / FID
      try {
        const fidObserver = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            const fidEntry = entry as PerformanceEventTiming;
            const value = fidEntry.processingStart - fidEntry.startTime;
            const rating = getRating("FID", value);
            const metric = { name: "FID", value, rating };

            if (isDev) {
              console.log(`[Perf] FID: ${Math.round(value)}ms (${rating})`);
            }
            reportToGA(metric);
          });
        });
        fidObserver.observe({ type: "first-input", buffered: true });
        observers.push(fidObserver);
      } catch {
        // First-input observer not supported
      }
    }

    // Navigation Timing (TTFB)
    if (performance && performance.getEntriesByType) {
      const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      if (navEntries.length > 0) {
        const ttfb = navEntries[0].responseStart;
        if (ttfb > 0) {
          const rating = getRating("TTFB", ttfb);
          const metric = { name: "TTFB", value: ttfb, rating };

          if (isDev) {
            console.log(`[Perf] TTFB: ${Math.round(ttfb)}ms (${rating})`);
          }
          reportToGA(metric);
        }
      }
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);
};
