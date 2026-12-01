import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { ServiceAccordions } from "@/components/sections/service-accordions";
import { EMPANELMENT_GROUPS, NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Hospital Empanelment & Insurance Consulting",
  description:
    "TPA empanelment, insurance company panels, Ayushman Bharat PM-JAY, CGHS, ECHS, ESIC, GIPSA, GIC, and ROHINI registration documentation support.",
  alternates: { canonical: "/insurance-empanelment" },
};

export default function InsuranceEmpanelmentPage() {
  return (
    <DivisionTemplate division={NINE_SERVICES[1]}>
      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-navy-700">
          Empanelment &amp; Scheme Categories
        </h2>
        <ServiceAccordions groups={EMPANELMENT_GROUPS} />
      </div>
    </DivisionTemplate>
  );
}
