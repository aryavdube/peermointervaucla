import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Keeps Next.js from writing AGENTS.md into the repository.
  agentRules: false,
  experimental: {
    // Lets pages answer with a real 403 through forbidden().
    authInterrupts: true,
    agentUpgrade: false,
    cpus: 2,
  },
  // The handout generator reads these fonts from disk while the server runs.
  outputFileTracingIncludes: {
    "/projects/**": ["./assets/fonts/*.ttf"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default config;
