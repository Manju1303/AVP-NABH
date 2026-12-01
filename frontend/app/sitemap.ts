import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://manju1303.github.io/AVP-NABH";
  const routes = [
    "",
    "/about-us",
    "/services",
    "/nabh-accreditation",
    "/insurance-empanelment",
    "/hospital-management",
    "/hospital-support",
    "/it-solutions",
    "/healthcare-digital-marketing",
    "/hospital-training-hr",
    "/hospital-signage",
    "/second-opinion",
    "/projects",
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
