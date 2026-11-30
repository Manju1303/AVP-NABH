import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { EIGHT_DIVISIONS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Management Consulting",
  description:
    "Hospital operational management, strategic planning, department workflow optimisation, HR planning, and performance analysis.",
  alternates: { canonical: "/hospital-management" },
};

export default function HospitalManagementPage() {
  return <DivisionTemplate division={EIGHT_DIVISIONS[1]} />;
}
