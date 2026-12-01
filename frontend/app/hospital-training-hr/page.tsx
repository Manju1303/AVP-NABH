import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Training & HR",
  description:
    "NABH awareness training, hospital quality and patient safety training, staff development, HR process design, and recruitment assistance.",
  alternates: { canonical: "/hospital-training-hr" },
};

export default function HospitalTrainingHrPage() {
  return <DivisionTemplate division={NINE_SERVICES[6]} />;
}
