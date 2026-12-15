import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

// What a page may load: everything comes from the website itself. Next writes its own scripts
// and styles into each page, so those may stand inline. A nonce would make every page render on
// request, and the hashes of those scripts change with each page and each build, so the pages
// stay static, and the website takes no input from a visitor. An inline handler, such as an
// onclick attribute, never runs: no page has one, and it is the usual way an injected tag runs
// code. The development server also evaluates code and talks over a socket, so the policy is
// set on a built website only.
const contentPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

// The headers of every answer: no guessing of file types, no address sent to other websites
// beyond the origin, no frame around a page, no access to the camera, the microphone or the
// place, and HTTPS only once a host serves it.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  ...(isProduction
    ? [{ key: "Content-Security-Policy", value: contentPolicy }]
    : []),
];

const nextConfiguration: NextConfig = {
  // The answers don't name the framework.
  poweredByHeader: false,
  // Next writes agent instructions as markdown by default. The rules for coding agents ship with
  // the package, in source/rules.ts.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Next draws no badge of its own over the page.
  devIndicators: false,
  // The pictures of the Cinematic page are screens with small words, so they are served at a
  // higher quality than the default.
  images: { qualities: [75, 90] },
  redirects: async function redirects() {
    return [{ source: "/", destination: "/brand-core", permanent: false }];
  },
  headers: async function headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfiguration;
