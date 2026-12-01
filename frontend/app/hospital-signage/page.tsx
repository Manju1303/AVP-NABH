import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Signage & Infrastructure",
  description:
    "Hospital wayfinding, department identification, directional and safety signage, patient information signage, quality displays, and infrastructure planning support.",
  alternates: { canonical: "/hospital-signage" },
};

export default function HospitalSignagePage() {
  return <DivisionTemplate division={NINE_SERVICES[7]} />;
}
