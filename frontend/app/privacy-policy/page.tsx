import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for AVP DigiCare Consulting Services describing enquiry handling, consent, confidentiality, and Indian DPDP alignment.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-brand-warm text-ink">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <PageHeader
        kicker="Governance"
        title="Privacy Policy"
        description="How AVP DigiCare Consulting Services collects, uses, and protects enquiry and clinical consultation information."
      />
      <section className="py-14">
        <div className="container-corporate max-w-4xl">
          <div className="space-y-5 rounded-3xl border border-border bg-white p-8 text-sm leading-relaxed text-ink-subtle shadow-card">
            <h2 className="font-heading text-lg font-bold text-ink">1. Information Collected</h2>
            <p>
              We collect only the contact details and service requirements you voluntarily submit
              through our consultation forms (Full Name, Hospital / Organisation, Phone Number,
              Email Address, Location, Required Service, and Brief Requirement).
            </p>
            <h2 className="font-heading text-lg font-bold text-ink">2. Purpose &amp; Consent</h2>
            <p>
              Submitted details are used solely to respond to your consulting, empanelment,
              technology, or second-opinion enquiry in alignment with Indian Digital Personal Data
              Protection (DPDP) principles.
            </p>
            <h2 className="font-heading text-lg font-bold text-ink">3. Medical Confidentiality</h2>
            <p>
              Any medical information shared during second-opinion coordination is handled under
              strict confidentiality, informed consent, and role-restricted access controls, and is
              never published on public pages.
            </p>
            <h2 className="font-heading text-lg font-bold text-ink">4. Contact</h2>
            <p>
              For privacy or data deletion requests, write to{" "}
              <strong className="text-brand-deep">avpdigicare@gmail.com</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
