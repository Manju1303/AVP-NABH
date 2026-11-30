import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { EIGHT_DIVISIONS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Healthcare Digital Marketing",
  description:
    "Healthcare website development, medical SEO, Google Ads, social media management, hospital branding, and patient engagement analytics.",
  alternates: { canonical: "/healthcare-digital-marketing" },
};

export default function HealthcareDigitalMarketingPage() {
  return <DivisionTemplate division={EIGHT_DIVISIONS[3]} />;
}
