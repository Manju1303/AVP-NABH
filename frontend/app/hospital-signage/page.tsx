import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { EIGHT_DIVISIONS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Signage & Infrastructure",
  description:
    "Hospital wayfinding systems, department identification, patient information signage, safety signage, and facility branding planning.",
  alternates: { canonical: "/hospital-signage" },
};

export default function HospitalSignagePage() {
  return <DivisionTemplate division={EIGHT_DIVISIONS[7]} />;
}
