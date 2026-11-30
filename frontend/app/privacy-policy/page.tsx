import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy (DPDP Aligned)",
  description:
    "Privacy Policy for AVP DigiCare Consulting Services describing data handling, consent, medical file protection, and DPDP Act principles.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <section className="bg-surface py-14">
        <div className="container-corporate max-w-4xl">
          <Card className="space-y-5 p-8 text-sm leading-relaxed text-ink-muted">
            <h1 className="font-heading text-3xl font-extrabold text-navy-700">
              Privacy Policy &amp; Data Protection Notice
            </h1>
            <p>
              AVP DigiCare Consulting Services processes personal, institutional, and health-related
              data in alignment with the Digital Personal Data Protection (DPDP) framework and
              applicable Indian healthcare confidentiality principles.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">1. Data We Collect</h2>
            <p>
              Depending on your interaction, we collect contact information for hospital enquiries
              and consultation bookings, facility profile details for NABH readiness assessments,
              and clinical documents explicitly uploaded by patients for second-opinion workflows.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">2. Purpose &amp; Consent</h2>
            <p>
              Information is processed strictly for the purpose stated at collection and backed by
              explicit consent records, timestamped audit trails, and role-based access controls.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">3. Security Safeguards</h2>
            <p>
              Passwords are hashed using Argon2, medical files are stored in private access-controlled
              buckets, and sensitive medical endpoints enforce strict authorisation checks.
            </p>
            <h2 className="font-heading text-lg font-bold text-navy-700">4. Grievance &amp; Contact</h2>
            <p>
              For data access, correction, or deletion requests, contact{" "}
              <strong className="text-navy-700">avpdigicare@gmail.com</strong>.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
