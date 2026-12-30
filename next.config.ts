import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Content Security Policy.
 *
 * The site uses Partial Prerendering (cacheComponents), which is incompatible
 * with per-request nonces, so inline scripts are allowed with 'unsafe-inline'.
 * Next.js streams its RSC payload through inline <script> tags, and the theme
 * boot script in layout.tsx is inline too. The rest stays locked to this
 * origin: no third-party scripts, no plugins, no framing, no <base> hijacking,
 * and forms can only post back here.
 *
 * Adding analytics, a CDN, or embeds? Add its origin to the matching directive.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Force HTTPS for 2 years (browsers ignore this over plain http, so it is
  // safe locally). Add "; preload" only after submitting to hstspreload.org.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Legacy clickjacking guard for browsers without frame-ancestors support.
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), serial=(), hid=(), magnetometer=(), gyroscope=(), accelerometer=(), browsing-topics=(), interest-cohort=()",
  },
  // Isolates the browsing context from cross-origin popups (tab-nabbing, XS-Leaks).
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,

  // Don't advertise the framework to attackers scanning for known CVEs.
  poweredByHeader: false,
  // Never ship original source code to the browser.
  productionBrowserSourceMaps: false,

  images: {
    // Every image is a static import, served from /_next/static/media.
    // Block the optimizer from fetching anything else (SSRF / resource abuse).
    localPatterns: [{ pathname: "/_next/static/media/**", search: "" }],
    remotePatterns: [],
    qualities: [75],
    dangerouslyAllowSVG: false,
    contentDispositionType: "attachment",
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
