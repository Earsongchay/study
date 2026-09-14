import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The current (16.3) caching model — see Stage 03. Disable this to fall
  // back to the classic fetch-cache/revalidate model instead.
  cacheComponents: true,
};

export default nextConfig;
