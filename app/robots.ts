import type { MetadataRoute } from "next";
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/demo/"] },
    sitemap: process.env.SITE_URL ? new URL("/sitemap.xml", process.env.SITE_URL).href : undefined,
  };
}
