// Every third party the site loads must be listed here, or the browser blocks it.
// 'unsafe-inline' stays for scripts: pages are static, so there is no
// per-request nonce for Next's own inline scripts, the GA consent snippet or
// the SOC questionnaire's inline handlers.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https://i.ytimg.com https://www.google.com https://*.gstatic.com https://*.google-analytics.com https://*.googletagmanager.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://challenges.cloudflare.com https://cloudflareinsights.com",
  "frame-src https://challenges.cloudflare.com",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  // Vercel sends "*" on static pages by default; no other site needs to read them.
  { key: "Access-Control-Allow-Origin", value: "https://www.purpleguard.io" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Repo root has its own package-lock.json (legacy app), which makes Next.js
  // misdetect the workspace root - pin it explicitly so file tracing (below)
  // resolves paths relative to next-app/, not the repo root.
  outputFileTracingRoot: __dirname,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // The old campaign landing page. Exact path only: /webinar/* files are not matched.
      { source: "/webinar", destination: "/events/ai-e-mail-protection-e-mail-under-attack", permanent: true },
      { source: "/reports/egypt-threat-intel-h1-2026", destination: "/reports/egypt-threat-report-2026", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  // private-documents/ lives outside public/ so it's never statically served,
  // but that also means Vercel's file tracer won't bundle it automatically -
  // this route reads from disk at runtime, so it must be included explicitly.
  outputFileTracingIncludes: {
    "app/api/documents/download/route": ["./private-documents/**/*"],
  },
};

module.exports = nextConfig;
