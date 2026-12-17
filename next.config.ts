import type { NextConfig } from "next";

const isPages = process.env.CF_PAGES === "1";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  images: { qualities: [75, 88], unoptimized: isPages },
};

if (isPages) {
  config.output = "export";
} else {
  config.headers = async () => {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  };
}
export default config;
