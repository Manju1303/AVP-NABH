import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { EIGHT_DIVISIONS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Training & HR Solutions",
  description:
    "Hospital staff recruitment assistance, NABH awareness training, patient safety workshops, quality training, and HR process improvement.",
  alternates: { canonical: "/hospital-training-hr" },
};

export default function HospitalTrainingHrPage() {
  return <DivisionTemplate division={EIGHT_DIVISIONS[6]} />;
}
