import type { MetadataRoute } from "next";
import { DRAFT_PROJECTS, LOCATION_PAGES, SAMPLE_BLOG_POSTS } from "@/lib/site-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const staticRoutes = [
    "",
    "/about-us",
    "/services",
    "/nabh-accreditation",
    "/hospital-management",
    "/insurance-empanelment",
    "/healthcare-digital-marketing",
    "/it-solutions",
    "/it-solutions/hospital-software",
    "/it-solutions/custom-software",
    "/it-solutions/ai-automation",
    "/second-opinion",
    "/doctors",
    "/hospital-training-hr",
    "/hospital-signage",
    "/projects",
    "/clients",
    "/blog",
    "/contact",
    "/book-consultation",
    "/nabh-readiness-assessment",
    "/privacy-policy",
    "/terms-and-conditions",
    "/medical-disclaimer",
  ];

  const locationRoutes = Object.keys(LOCATION_PAGES).map((s) => `/${s}`);
  const projectRoutes = DRAFT_PROJECTS.map((p) => `/projects/${p.slug}`);
  const blogRoutes = SAMPLE_BLOG_POSTS.map((b) => `/blog/${b.slug}`);

  return [...staticRoutes, ...locationRoutes, ...projectRoutes, ...blogRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
