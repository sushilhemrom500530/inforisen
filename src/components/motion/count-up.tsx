"use client";

import { useEffect, useRef } from "react";

type CountUpProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
};

const format = (value: number, decimals: number) =>
  value.toLocaleString("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  });

/**
 * Renders the final number on the server (so it is correct without
 * JavaScript and for search engines), then counts up from zero the first
 * time it scrolls into view.
 */
export default function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1600,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const finalText = `${prefix}${format(value, decimals)}${suffix}`;

  useEffect(() => {
    const element = ref.current;

    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;

    const run = () => {
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.textContent = `${prefix}${format(value * eased, decimals)}${suffix}`;

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.6 },
    );

    // Only animate numbers that start off-screen; visible ones keep their value.
    const rect = element.getBoundingClientRect();
    if (rect.top > window.innerHeight) {
      element.textContent = `${prefix}${format(0, decimals)}${suffix}`;
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = finalText;
    };
  }, [value, decimals, prefix, suffix, duration, finalText]);

  return (
    <span ref={ref} suppressHydrationWarning>
      {finalText}
    </span>
  );
}
