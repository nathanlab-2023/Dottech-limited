import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@dottech/ui", "@dottech/design-system", "@dottech/layouts"],
};

export default nextConfig;
