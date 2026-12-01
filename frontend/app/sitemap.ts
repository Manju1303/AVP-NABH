import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://manju1303.github.io/AVP-NABH";
  const routes = [
    "",
    "/about-us",
    "/services",
    "/it-solutions",
    "/second-opinion",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/medical-disclaimer",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
