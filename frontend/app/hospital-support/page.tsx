import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Support & Integrated Solutions",
  description:
    "Complete support for every stage of hospital operations — documentation, registration guidance, infrastructure, signage, BMW & fire coordination, and staffing.",
  alternates: { canonical: "/hospital-support" },
};

export default function HospitalSupportPage() {
  return <DivisionTemplate division={NINE_SERVICES[3]} />;
}
