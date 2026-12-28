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
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com https://static.cloudflareinsights.com https://analytics.ahrefs.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https://i.ytimg.com https://www.google.com https://*.gstatic.com https://*.google-analytics.com https://*.googletagmanager.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://challenges.cloudflare.com https://cloudflareinsights.com https://analytics.ahrefs.com",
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
      // Old service addresses, one hop to the final page.
      { source: "/services/purple-x", destination: "/services", permanent: true },
      { source: "/services/purple-x/purplevapt", destination: "/services/penetration-testing", permanent: true },
      { source: "/services/purple-x/purplevapt/calculator", destination: "/services/penetration-testing/calculator", permanent: true },
      { source: "/services/purple-x/purplestrike", destination: "/services/penetration-testing/red-teaming", permanent: true },
      { source: "/services/purple-x/purpleconfig", destination: "/services/penetration-testing", permanent: true },
      { source: "/services/purple-x/purplesoc", destination: "/services/managed-soc", permanent: true },
      { source: "/services/purple-x/purplesoc/questionnaire", destination: "/services/managed-soc/questionnaire", permanent: true },
      { source: "/services/purple-x/purplesentinel", destination: "/services/managed-soc", permanent: true },
      { source: "/services/purple-x/purplereveal", destination: "/services/managed-soc", permanent: true },
      { source: "/services/purple-x/purplesentry", destination: "/services/digital-risk-protection", permanent: true },
      { source: "/services/managed-x", destination: "/services/managed-infrastructure", permanent: true },
      { source: "/services/managed-x/managed-edr", destination: "/services/managed-soc/managed-edr", permanent: true },
      { source: "/services/managed-x/managed-endpoint", destination: "/services/managed-infrastructure/endpoint-management", permanent: true },
      { source: "/services/managed-x/managed-firewall", destination: "/services/managed-infrastructure/managed-firewall", permanent: true },
      { source: "/services/managed-x/managed-waf", destination: "/services/managed-infrastructure/managed-waf", permanent: true },
      { source: "/services/managed-x/managed-email-security", destination: "/services/managed-infrastructure/email-security", permanent: true },
      { source: "/services/managed-x/managed-backup-bcdr", destination: "/services/managed-infrastructure/backup-disaster-recovery", permanent: true },
      { source: "/services/managed-x/managed-identity", destination: "/services/managed-infrastructure/identity-access-management", permanent: true },
      { source: "/services/managed-x/managed-sase-ztna", destination: "/services/managed-infrastructure/sase-ztna", permanent: true },
      { source: "/solutions/zero-trust-secure-remote-access", destination: "/services/managed-infrastructure/sase-ztna", permanent: true },
      { source: "/solutions/external-attack-surface-management", destination: "/services/digital-risk-protection/attack-surface-management", permanent: true },
      { source: "/blog/egypt-cyberthreat-landscape-2026", destination: "/blog/penetration-testing-egypt", permanent: true },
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
