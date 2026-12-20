import type { NextConfig } from "next";
import { mediaHostRules } from "./src/lib/media-host";

const development = process.env.NODE_ENV === "development";
const mediaSources = mediaHostRules()
  .filter((host) => /^\.?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.?$/.test(host))
  .map((host) => `https://${host.startsWith(".") ? "*" : ""}${host}`);

const contentSecurityPolicy = [
  "default-src 'self'",
  // Statically rendered App Router pages include inline hydration scripts.
  `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `connect-src 'self'${development ? " ws: wss:" : ""}`,
  ["img-src 'self' data:", ...mediaSources].join(" "),
  ["media-src 'self'", ...mediaSources].join(" "),
  "frame-src https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Ship the bundled yt-dlp binary with the API functions on Vercel.
  outputFileTracingIncludes: { "/api/instagram/*": ["./bin/yt-dlp"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
