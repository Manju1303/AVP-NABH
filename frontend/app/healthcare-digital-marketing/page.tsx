import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Healthcare Digital Marketing",
  description:
    "Healthcare website development, search engine optimisation, Google Business Profile management, social media, Google Ads, and hospital branding.",
  alternates: { canonical: "/healthcare-digital-marketing" },
};

export default function HealthcareDigitalMarketingPage() {
  return <DivisionTemplate division={NINE_SERVICES[5]} />;
}
