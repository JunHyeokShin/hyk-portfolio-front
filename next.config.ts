import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, type PHASE_TYPE } from "next/constants";

const nextConfig = (phase: PHASE_TYPE): NextConfig => ({
  allowedDevOrigins: ["172.30.1.*", "192.168.0.*"],
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    remotePatterns: [new URL("/resources/**", process.env.NEXT_PUBLIC_API_URL)],
    qualities: [100],
    dangerouslyAllowLocalIP: phase === PHASE_DEVELOPMENT_SERVER,
  },
  redirects: async () => [{ source: "/projects", destination: "/", permanent: false }],
});

export default nextConfig;
