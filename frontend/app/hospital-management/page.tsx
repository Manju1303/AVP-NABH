import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Management Consulting",
  description:
    "Hospital setup and planning support, operations consulting, workflow optimisation, HR planning, process improvement, and growth strategy.",
  alternates: { canonical: "/hospital-management" },
};

export default function HospitalManagementPage() {
  return <DivisionTemplate division={NINE_SERVICES[2]} />;
}
