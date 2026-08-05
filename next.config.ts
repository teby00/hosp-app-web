import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  reactCompiler: true,
  partialPrefetching: true,
  experimental: {
    authInterrupts: true,
    turbopackRustReactCompiler: true,
  },
};

export default nextConfig;
