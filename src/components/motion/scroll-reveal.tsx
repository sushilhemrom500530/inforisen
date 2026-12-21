"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Reveals every `[data-reveal]` element the first time it scrolls into view.
 *
 * The root layout's inline script sets `data-motion="ready"` on <html> before
 * first paint, which is what hides the elements (see globals.css). This
 * component then marks them with `data-revealed`. That attribute is not a
 * React prop, so setting it is safe even before a section has hydrated
 * (a className change would cause a hydration mismatch). `data-motion-live`
 * tells the inline script's safety timer that JavaScript is running.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-motion-live", "");

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"),
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.setAttribute("data-revealed", ""));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
