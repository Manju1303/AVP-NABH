import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { EIGHT_DIVISIONS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Insurance & Empanelment Services",
  description:
    "Hospital insurance desk setup, empanelment application documentation assistance, claims management guidance, and authorised insurance consultation.",
  alternates: { canonical: "/insurance-empanelment" },
};

export default function InsuranceEmpanelmentPage() {
  return <DivisionTemplate division={EIGHT_DIVISIONS[2]} />;
}
