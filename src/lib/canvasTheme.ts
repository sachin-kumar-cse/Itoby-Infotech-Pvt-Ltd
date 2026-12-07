"use client";

/**
 * Reads and caches the `--primary` CSS custom property without forcing
 * synchronous style recalculations inside 60fps requestAnimationFrame loops.
 */
export function observePrimaryHsl(onChange: (hsl: string) => void): () => void {
  const read = () => {
    const val = getComputedStyle(document.documentElement)
      .getPropertyValue("--primary")
      .trim();
    onChange(val || "218 100% 46%");
  };

  read();

  const observer = new MutationObserver(() => read());
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style", "class"],
  });

  return () => observer.disconnect();
}

/**
 * Observes both viewport intersection and document visibility so off-screen
 * or background-tab canvas loops suspend completely and resume automatically.
 */
export function observeCanvasVisibility(
  el: Element,
  onVisibilityChange: (visible: boolean) => void
): () => void {
  let isIntersecting = true;
  let isTabVisible = !document.hidden;

  const notify = () => {
    onVisibilityChange(isIntersecting && isTabVisible);
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        isIntersecting = entry.isIntersecting;
      }
      notify();
    },
    { threshold: 0.02 }
  );
  io.observe(el);

  const handleVisibility = () => {
    isTabVisible = !document.hidden;
    notify();
  };
  document.addEventListener("visibilitychange", handleVisibility);

  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", handleVisibility);
  };
}
