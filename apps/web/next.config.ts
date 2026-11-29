import type { NextConfig } from "next"
import { PHASE_DEVELOPMENT_SERVER } from "next/constants"

const nextConfig = (phase: string): NextConfig => {
  const basePath = phase === PHASE_DEVELOPMENT_SERVER ? "" : "/Porto-CV"

  return {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
    env: { NEXT_PUBLIC_BASE_PATH: basePath },
    transpilePackages: ["@workspace/ui"],
  }
}

export default nextConfig
