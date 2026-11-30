import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { Card } from "@/components/ui/card";
import { EIGHT_DIVISIONS, EMPANELMENT_DIRECTORY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Insurance, TPA, ROHINI & Government Scheme Empanelment",
  description:
    "Hospital insurance desk setup, ROHINI registration, GIPSA PPN, TPA empanelment, private insurer panels, and PM-JAY, CMCHIS, CGHS, ECHS & ESIC empanelment documentation.",
  alternates: { canonical: "/insurance-empanelment" },
};

export default function InsuranceEmpanelmentPage() {
  return (
    <DivisionTemplate division={EIGHT_DIVISIONS[2]}>
      <Card className="p-7">
        <h3 className="font-heading text-xl font-bold text-navy-700">
          ROHINI &amp; Government Healthcare Scheme Empanelment
        </h3>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {EMPANELMENT_DIRECTORY.governmentSchemesAndRegistrations.map((item) => (
            <div
              key={item}
              className="rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-navy-700"
            >
              {item}
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-7">
        <h3 className="font-heading text-xl font-bold text-navy-700">
          Insurance Companies, GIPSA PPN &amp; GIC Panels
        </h3>
        <p className="mt-1 text-xs text-ink-muted">
          Empanelment application &amp; documentation assistance across major public and private health insurers:
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {EMPANELMENT_DIRECTORY.insurersAndPanels.map((ins) => (
            <span
              key={ins}
              className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink"
            >
              {ins}
            </span>
          ))}
        </div>
      </Card>

      <Card className="p-7">
        <h3 className="font-heading text-xl font-bold text-navy-700">
          Third Party Administrator (TPA) Empanelment Support
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {EMPANELMENT_DIRECTORY.tpas.map((tpa) => (
            <span
              key={tpa}
              className="rounded-lg border border-teal-200 bg-teal-50/70 px-3 py-1.5 text-xs font-semibold text-teal-800"
            >
              {tpa}
            </span>
          ))}
        </div>
      </Card>

      <Card className="p-7">
        <h3 className="font-heading text-xl font-bold text-navy-700">
          Six-Step Empanelment &amp; Insurance Desk Workflow
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {EMPANELMENT_DIRECTORY.workflowSteps.map((s) => (
            <div key={s.step} className="rounded-xl border border-border bg-surface p-4">
              <span className="text-xs font-bold text-teal-600">Step {s.step}</span>
              <p className="mt-1 text-sm font-bold text-navy-700">{s.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </DivisionTemplate>
  );
}
