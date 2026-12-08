import type { NextConfig } from "next";

const nextConfiguration: NextConfig = {
  // The design system ships its data as TypeScript, so Next compiles it.
  transpilePackages: ["@pcx-agency/design-system"],
  // Next writes agent instructions as markdown by default. The team keeps them in the command
  // center.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Nothing sits over the page while it is reviewed.
  devIndicators: false,
  redirects: async function redirects() {
    return [{ source: "/", destination: "/color", permanent: false }];
  },
};

export default nextConfiguration;
