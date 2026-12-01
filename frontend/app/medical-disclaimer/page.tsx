import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Medical & Regulatory Disclaimer",
  description:
    "Important medical, telemedicine, AI boundary, and independent accreditation/empanelment disclaimers for AVP DigiCare Consulting Services.",
  alternates: { canonical: "/medical-disclaimer" },
};

export default function MedicalDisclaimerPage() {
  return (
    <div className="bg-brand-warm text-ink">
      <Breadcrumbs items={[{ label: "Medical Disclaimer" }]} />
      <PageHeader
        kicker="Clinical & Regulatory Notice"
        title="Medical & Regulatory Disclaimer"
        description="Clear boundaries regarding medical second opinions, emergency care, AI tools, and independent accreditation/empanelment consulting."
      />
      <section className="py-14">
        <div className="container-corporate max-w-4xl">
          <div className="space-y-5 rounded-3xl border border-border bg-white p-8 text-sm leading-relaxed text-ink-subtle shadow-card">
            <h2 className="font-heading text-lg font-bold text-ink">
              1. Not a Medical Practitioner or Emergency Service
            </h2>
            <p>
              AVP DigiCare Consulting Services is not itself a medical practitioner and does not
              provide emergency or primary care. If a patient experiences acute symptoms or a medical
              emergency, visit the nearest hospital emergency department immediately.
            </p>
            <h2 className="font-heading text-lg font-bold text-ink">
              2. Independent Clinical Judgement &amp; AI Policy
            </h2>
            <p>
              Second opinions are authored solely by qualified, registered medical practitioners
              after reviewing patient records under informed consent. AI-generated content is never
              presented as a doctor&apos;s medical opinion.
            </p>
            <h2 className="font-heading text-lg font-bold text-ink">
              3. Independent Accreditation &amp; Empanelment Advisory
            </h2>
            <p>
              AVP DigiCare is not officially affiliated with NABH, NABL, QCI, GIPSA, GIC, IRDAI, or
              government health schemes, and makes no guarantee of certification or panel approval.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
