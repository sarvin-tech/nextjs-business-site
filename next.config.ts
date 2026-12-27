import type { NextConfig } from "next";

/** Public agent files that other agentic websites and tools read from their own origin. */
const PUBLIC_AGENT_FILES = [
  "/agent-manifest.json",
  "/lumen_desk",
  "/lumen_desk.network.json",
  "/lumen_desk.hocon",
  "/links.json",
  "/agent-mcp.json",
  "/.well-known/nsdeploy.json",
  "/.well-known/nsdeploy-agent.json",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
  async rewrites() {
    return {
      // The published network URL (spec section 3.2: site base + network name) also serves the
      // network definition itself, so people and tools opening it get the JSON, not a 404.
      // Before the filesystem and the [locale] route, which would otherwise match "lumen_desk".
      beforeFiles: [{ source: "/lumen_desk", destination: "/lumen_desk.network.json" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // Every page except the action bridge, which callers load in a hidden frame.
        source: "/((?!bridge/).*)",
        headers: [{ key: "X-Frame-Options", value: "DENY" }],
      },
      ...PUBLIC_AGENT_FILES.map((source) => ({
        source,
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      })),
      {
        source: "/lumen_desk",
        headers: [{ key: "Content-Type", value: "application/json; charset=utf-8" }],
      },
      {
        // Optional coded tools run here, isolated from the page (MVP spec, section 3.3).
        source: "/runtime/sandbox-worker.js",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
