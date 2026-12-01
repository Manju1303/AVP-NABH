import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing use of the AVP DigiCare Consulting Services website.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Terms and Conditions" }]} />
      <PageHeader
        kicker="Governance"
        title="Terms and Conditions"
        description="Terms governing informational use and service enquiries on the AVP DigiCare Consulting Services website."
      />
      <section className="bg-surface py-14">
        <div className="container-corporate max-w-4xl">
          <div className="space-y-5 rounded-2xl border border-border bg-white p-8 text-sm leading-relaxed text-ink-muted shadow-card">
            <h2 className="font-heading text-lg font-bold text-navy-700">1. Consulting &amp; Technology Engagements</h2>
            <p>
              Information published on this website provides an overview of AVP DigiCare&apos;s
              consulting, empanelment, hospital support, and technology divisions. Formal
              engagements are governed by written scope-of-work agreements.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">2. Independent Advisory</h2>
            <p>
              AVP DigiCare does not guarantee accreditation certifications or insurance/government
              panel approvals, which remain the sole decision of the respective accrediting body,
              insurer, TPA, or public authority.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">3. Second Opinion Network</h2>
            <p>
              Specialist second opinions operate only through verified, registered medical
              practitioners following informed consent and applicable Indian telemedicine rules.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
