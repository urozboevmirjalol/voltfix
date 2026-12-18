import type { NextConfig } from "next";

// MOBILE_EXPORT=1 bo'lsa — Android ilova (Capacitor) uchun statik eksport (out/ papkasi).
const mobile = process.env.MOBILE_EXPORT === "1";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  ...(mobile ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
