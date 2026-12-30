#!/usr/bin/env node
/**
 * Black-box security test suite for the Inforisen site.
 *
 * Run against a production build (not `next dev`):
 *   npm run build && npm start          # in one terminal
 *   npm run security:check              # in another
 *
 * Target another host with: BASE_URL=https://example.com npm run security:check
 * Exits non-zero if any check fails, so it can gate CI.
 */
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import net from "node:net";

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const results = [];

function record(group, name, pass, detail = "") {
  results.push({ group, name, pass, detail });
}

async function get(path, init = {}) {
  return fetch(BASE + path, { redirect: "manual", ...init });
}

// ---------------------------------------------------------------- headers
async function checkHeaders() {
  const targets = ["/", "/this-page-does-not-exist"];
  for (const path of targets) {
    const res = await get(path);
    const h = res.headers;
    const g = `Headers ${path}`;
    const csp = h.get("content-security-policy") || "";

    record(g, "Content-Security-Policy present", csp.length > 0);
    for (const directive of [
      "default-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ]) {
      record(g, `CSP has ${directive}`, csp.includes(directive));
    }
    record(g, "CSP has no 'unsafe-eval' in production", !csp.includes("unsafe-eval"), csp && "");
    record(g, "CSP has no wildcard * source", !/\s\*(\s|;|$)/.test(csp));

    const hsts = h.get("strict-transport-security") || "";
    const maxAge = Number(/max-age=(\d+)/.exec(hsts)?.[1] || 0);
    record(g, "HSTS max-age >= 1 year", maxAge >= 31536000, hsts);
    record(g, "X-Content-Type-Options: nosniff", h.get("x-content-type-options") === "nosniff");
    record(g, "X-Frame-Options: DENY", (h.get("x-frame-options") || "").toUpperCase() === "DENY");
    record(g, "Referrer-Policy set", /strict-origin|no-referrer|same-origin/.test(h.get("referrer-policy") || ""));
    const pp = h.get("permissions-policy") || "";
    record(g, "Permissions-Policy denies camera/mic/geolocation", ["camera=()", "microphone=()", "geolocation=()"].every((p) => pp.includes(p)));
    record(g, "Cross-Origin-Opener-Policy: same-origin", h.get("cross-origin-opener-policy") === "same-origin");
    record(g, "No X-Powered-By fingerprint", !h.has("x-powered-by"), h.get("x-powered-by") || "");
    record(g, "No Server version leak", !/\d/.test(h.get("server") || ""), h.get("server") || "");
  }

  // Static assets must also be nosniff, or a polyglot file could run as script.
  const html = await (await get("/")).text();
  const asset = /\/_next\/static\/[^"']+\.js/.exec(html)?.[0];
  if (asset) {
    const res = await get(asset);
    record("Headers static asset", "JS chunk served with nosniff", res.headers.get("x-content-type-options") === "nosniff");
    record("Headers static asset", "JS chunk has JavaScript MIME type", /javascript/.test(res.headers.get("content-type") || ""));
  } else {
    record("Headers static asset", "Found a JS chunk to test", false);
  }
}

// ------------------------------------------------- sensitive file exposure
async function checkFileExposure() {
  const paths = [
    "/.env", "/.env.local", "/.env.production", "/.git/config", "/.git/HEAD",
    "/package.json", "/package-lock.json", "/next.config.ts", "/tsconfig.json",
    "/src/app/layout.tsx", "/.next/BUILD_ID", "/_next/../package.json",
    "/%2e%2e/%2e%2e/package.json", "/_next/static/..%2f..%2fpackage.json",
    "/_next/static/%2e%2e/%2e%2e/%2e%2e/package.json", "/..%5c..%5cpackage.json",
    "/_next/static/../../../../etc/passwd", "/server.js", "/.DS_Store",
  ];
  for (const path of paths) {
    const res = await get(path);
    const body = await res.text();
    const leaked = res.status === 200 && /"dependencies"|\[core\]|ref: refs|root:x:0|NODE_ENV|import type|compilerOptions/.test(body);
    record("File exposure", `${path} not exposed`, !leaked, `status ${res.status}`);
  }

  // Production source maps reveal the original source code.
  const html = await (await get("/")).text();
  const chunks = [...html.matchAll(/\/_next\/static\/[^"']+\.js/g)].map((m) => m[0]).slice(0, 5);
  let mapsServed = 0;
  for (const c of chunks) if ((await get(c + ".map")).status === 200) mapsServed++;
  record("File exposure", "No production source maps served", mapsServed === 0, `${mapsServed}/${chunks.length} maps served`);
}

// ---------------------------------------------------------- injection
async function checkInjection() {
  const payloads = [
    `<script>alert(1)</script>`,
    `"><img src=x onerror=alert(1)>`,
    `javascript:alert(1)`,
    `'-alert(1)-'`,
    `</script><svg onload=alert(1)>`,
  ];
  const probes = ["/?q=", "/services?platform=", "/blog/", "/?__nextLocale=", "/?_rsc="];
  for (const probe of probes) {
    for (const p of payloads) {
      const res = await get(probe + encodeURIComponent(p));
      const body = await res.text();
      // A raw (unescaped) payload in the HTML means reflected XSS.
      const reflected = body.includes(p) && /[<>"]/.test(p);
      record("Reflected XSS", `${probe}${p.slice(0, 22)} not reflected raw`, !reflected, `status ${res.status}`);
    }
  }

  // Host header injection: forged Host must never end up in links or redirects.
  const raw = await rawRequest("GET / HTTP/1.1\r\nHost: evil-attacker.test\r\nConnection: close\r\n\r\n");
  record("Host header", "Forged Host not reflected", !/evil-attacker\.test/.test(raw));

  const res = await get("/", { headers: { "X-Forwarded-Host": "evil-attacker.test" } });
  const body = await res.text();
  record("Host header", "X-Forwarded-Host not reflected", !body.includes("evil-attacker.test") && !(res.headers.get("location") || "").includes("evil"));
}

// -------------------------------------------------------- open redirect
async function checkRedirects() {
  const paths = ["//evil-attacker.test", "/\\evil-attacker.test", "//evil-attacker.test/%2e%2e", "/%2f%2fevil-attacker.test", "/%5cevil-attacker.test", "/_next/image?url=//evil-attacker.test"];
  for (const path of paths) {
    const res = await get(path);
    const loc = res.headers.get("location") || "";
    // Resolve the redirect the way a browser would; only a different host is off-site.
    const target = loc ? new URL(loc.replace(/\\/g, "/"), BASE).host : new URL(BASE).host;
    record("Open redirect", `${path} does not redirect off-site`, target === new URL(BASE).host, loc ? `-> ${loc}` : `status ${res.status}`);
  }
}

// ------------------------------------------------------- image optimizer
async function checkImageOptimizer() {
  const urls = [
    "https://evil-attacker.test/a.png",
    "http://169.254.169.254/latest/meta-data/",
    "http://127.0.0.1:22/",
    "file:///etc/passwd",
  ];
  for (const u of urls) {
    const res = await get(`/_next/image?url=${encodeURIComponent(u)}&w=64&q=75`);
    record("Image optimizer SSRF", `refuses ${u.slice(0, 32)}`, res.status >= 400, `status ${res.status}`);
  }
  // Abuse via absurd sizes / quality (resource exhaustion).
  const big = await get(`/_next/image?url=${encodeURIComponent("/favicon.ico")}&w=99999&q=75`);
  record("Image optimizer abuse", "rejects width=99999", big.status >= 400, `status ${big.status}`);
  const q = await get(`/_next/image?url=${encodeURIComponent("/favicon.ico")}&w=64&q=1`);
  record("Image optimizer abuse", "rejects paths outside /_next/static/media", q.status >= 400, `status ${q.status}`);

  // The real images on the page must still work.
  const html = await (await get("/")).text();
  const img = /\/_next\/image\?url=([^&"]+)&amp;w=(\d+)&amp;q=(\d+)/.exec(html);
  if (img) {
    const ok = await get(`/_next/image?url=${img[1]}&w=${img[2]}&q=${img[3]}`);
    record("Image optimizer abuse", "legitimate site image still served", ok.status === 200, `status ${ok.status}`);
  }
}

// ---------------------------------------------------------------- methods
async function checkMethods() {
  for (const method of ["TRACE", "TRACK", "PUT", "DELETE", "PATCH"]) {
    const res = await get("/", { method }).catch((e) => ({ status: 0, text: async () => String(e) }));
    const body = await res.text();
    const echoes = /TRACE \/|TRACK \//.test(body);
    record("HTTP methods", `${method} / not accepted`, res.status !== 200 && !echoes, `status ${res.status}`);
  }
  const post = await get("/", { method: "POST", headers: { "Next-Action": "deadbeef" }, body: "[]" });
  record("HTTP methods", "Forged Server Action id rejected", post.status >= 400, `status ${post.status}`);
}

// ---------------------------------------------------- robustness / DoS
async function checkRobustness() {
  const longPath = "/" + "A".repeat(20000);
  const r1 = await get(longPath).catch(() => ({ status: 0 }));
  record("Robustness", "20 KB URL handled without crash", r1.status !== 0 && r1.status !== 500, `status ${r1.status}`);

  const r2 = await get("/", { headers: { "X-Junk": "B".repeat(60000) } }).catch(() => ({ status: 0 }));
  record("Robustness", "60 KB header rejected or handled", r2.status !== 500, `status ${r2.status}`);

  const r3 = await get("/%00%ff%c0%af").catch(() => ({ status: 0 }));
  record("Robustness", "Malformed URL encoding no 500", r3.status !== 500, `status ${r3.status}`);

  // Error pages must not leak stack traces or internal paths.
  const r4 = await get("/%E0%A4%A");
  const body = await r4.text();
  record("Robustness", "Error page leaks no stack/paths", !/at \w+ \(|node_modules|[A-Z]:\\\\|\/home\//.test(body), `status ${r4.status}`);

  const alive = await get("/");
  record("Robustness", "Server still healthy after attacks", alive.status === 200);
}

// ------------------------------------------- build output secret scanning
async function checkBundleSecrets() {
  const dir = join(process.cwd(), ".next", "static");
  const patterns = [
    [/sk_(live|test)_[0-9a-zA-Z]{10,}/, "Stripe secret key"],
    [/AKIA[0-9A-Z]{16}/, "AWS access key"],
    [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "Private key"],
    [/ghp_[0-9A-Za-z]{30,}/, "GitHub token"],
    [/AIza[0-9A-Za-z_-]{35}/, "Google API key"],
    [/xox[baprs]-[0-9A-Za-z-]{10,}/, "Slack token"],
    [/(password|secret|api[_-]?key)\s*[:=]\s*["'][^"']{8,}["']/i, "Hard-coded credential"],
  ];
  let files = [];
  try {
    files = await readdir(dir, { recursive: true });
  } catch {
    record("Bundle secrets", "Build output found (.next/static)", false, "run npm run build first");
    return;
  }
  const hits = [];
  for (const f of files) {
    if (!/\.(js|css|json|html)$/.test(f)) continue;
    const text = await readFile(join(dir, f), "utf8");
    for (const [re, label] of patterns) if (re.test(text)) hits.push(`${label} in ${f}`);
  }
  record("Bundle secrets", "No secrets shipped to the browser", hits.length === 0, hits.join("; "));
}

function rawRequest(payload) {
  const { hostname, port } = new URL(BASE);
  return new Promise((resolve) => {
    const sock = net.connect(Number(port) || 80, hostname, () => sock.write(payload));
    let data = "";
    sock.setTimeout(5000, () => sock.destroy());
    sock.on("data", (d) => (data += d));
    sock.on("close", () => resolve(data));
    sock.on("error", () => resolve(data));
  });
}

// ------------------------------------------------------------------ run
try {
  await get("/");
} catch {
  console.error(`Cannot reach ${BASE}. Start the site first (npm run build && npm start).`);
  process.exit(2);
}

const isLocal = /localhost|127\.0\.0\.1/.test(BASE);
await checkHeaders();
await checkFileExposure();
await checkInjection();
await checkRedirects();
await checkImageOptimizer();
await checkMethods();
await checkRobustness();
if (isLocal) await checkBundleSecrets();

let group = "";
for (const r of results) {
  if (r.group !== group) console.log(`\n\x1b[1m${(group = r.group)}\x1b[0m`);
  console.log(`  ${r.pass ? "\x1b[32mPASS\x1b[0m" : "\x1b[31mFAIL\x1b[0m"}  ${r.name}${r.detail && !r.pass ? `  (${r.detail})` : ""}`);
}
const failed = results.filter((r) => !r.pass).length;
console.log(`\n${results.length - failed}/${results.length} checks passed against ${BASE}`);
process.exit(failed ? 1 : 0);
