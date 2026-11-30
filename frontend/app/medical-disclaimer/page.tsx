import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Medical & NABH Disclaimer",
  description:
    "Important medical, telemedicine, AI boundary, and independent NABH consulting disclaimers for AVP DigiCare Consulting Services.",
  alternates: { canonical: "/medical-disclaimer" },
};

export default function MedicalDisclaimerPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Medical & NABH Disclaimer" }]} />
      <section className="bg-surface py-14">
        <div className="container-corporate max-w-4xl">
          <Card className="space-y-5 p-8 text-sm leading-relaxed text-ink-muted">
            <h1 className="font-heading text-3xl font-extrabold text-navy-700">
              Medical, Telemedicine &amp; NABH Advisory Disclaimer
            </h1>
            <h2 className="font-heading text-lg font-bold text-navy-700">
              1. Independent NABH Consulting Disclaimer
            </h2>
            <p>
              AVP DigiCare Consulting Services is an independent healthcare quality and hospital
              management consultancy. We are not affiliated with, endorsed by, or an official agent
              of NABH or QCI. Readiness assessments and gap reports generated on this site are
              preliminary self-assessments and do not guarantee accreditation.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">
              2. Second Opinion &amp; Emergency Boundary
            </h2>
            <p>
              The Second Opinion module is not an emergency service. If you or a patient experience
              acute chest pain, breathing difficulty, trauma, stroke symptoms, or any medical
              emergency, immediately visit the nearest emergency department.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">
              3. Human Clinical Judgement &amp; AI Policy
            </h2>
            <p>
              Medical opinions delivered through our platform come exclusively from qualified,
              verified, registered medical practitioners exercising independent clinical judgement.
              AI-generated text is never presented as a doctor&apos;s medical opinion.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
