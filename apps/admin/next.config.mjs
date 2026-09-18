const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  transpilePackages: ["@dottech/ui", "@dottech/design-system", "@dottech/layouts"],
};

export default nextConfig;
