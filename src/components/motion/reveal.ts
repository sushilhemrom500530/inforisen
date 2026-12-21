import type { CSSProperties } from "react";

/** Inline style that staggers a `[data-reveal]` element by its list index. */
export function revealDelay(index: number, step = 80, base = 0): CSSProperties {
  return { "--reveal-delay": `${base + index * step}ms` } as CSSProperties;
}

/** Runs in <head> before first paint so revealed content never flashes. */
export const motionBootScript = `(function(){try{var d=document.documentElement;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.setAttribute("data-motion","ready");setTimeout(function(){if(!d.hasAttribute("data-motion-live"))d.removeAttribute("data-motion")},3500)}catch(e){}})()`;
