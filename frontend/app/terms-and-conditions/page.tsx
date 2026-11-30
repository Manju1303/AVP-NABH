import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use for AVP DigiCare Consulting Services website and platforms.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
      <section className="bg-surface py-14">
        <div className="container-corporate max-w-4xl">
          <Card className="space-y-5 p-8 text-sm leading-relaxed text-ink-muted">
            <h1 className="font-heading text-3xl font-extrabold text-navy-700">Terms &amp; Conditions</h1>
            <p>
              By accessing AVP DigiCare Consulting Services platforms, you agree to provide accurate
              organisational or personal details and use our consulting, assessment, and medical
              directory features responsibly.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">1. Consulting Scope</h2>
            <p>
              All hospital management, NABH readiness, insurance desk, and IT engagements are
              governed by formal written scope-of-work agreements.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">2. Preliminary Assessments</h2>
            <p>
              The online NABH Readiness Assessment provides a preliminary self-assessment indicator
              for internal planning and does not constitute an official accreditation audit.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">3. Second Opinion Platform</h2>
            <p>
              Specialist profiles are listed only after administrative credential review. Live
              teleconsultations and payment gateways activate only when legal and clinical approvals
              are enabled in platform configuration.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
