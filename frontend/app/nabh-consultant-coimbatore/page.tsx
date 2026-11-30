import type { Metadata } from "next";
import { LocationTemplate } from "@/components/sections/location-template";
import { LOCATION_PAGES } from "@/lib/site-data";

const cfg = LOCATION_PAGES["nabh-consultant-coimbatore"];
export const metadata: Metadata = {
  title: cfg.metaTitle,
  description: cfg.metaDescription,
  alternates: { canonical: `/${cfg.slug}` },
};
export default function Page() {
  return <LocationTemplate config={cfg} />;
}
