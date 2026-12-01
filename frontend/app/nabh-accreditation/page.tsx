import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Accreditation & Quality Consulting",
  description:
    "Independent NABH, Pre-Entry, NABL, and QCI quality consulting, gap assessments, SOP implementation, internal audits, mock assessments, and patient safety support.",
  alternates: { canonical: "/nabh-accreditation" },
};

export default function NabhAccreditationPage() {
  return <DivisionTemplate division={NINE_SERVICES[0]} />;
}
