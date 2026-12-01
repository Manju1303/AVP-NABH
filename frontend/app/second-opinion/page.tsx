import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, ShieldAlert, Stethoscope } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { MotionReveal } from "@/components/ui/motion-primitives";
import { SECOND_OPINION_SPECIALTIES, SECOND_OPINION_STEPS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Specialist Doctor Network & Second Opinion",
  description:
    "Connect with qualified medical specialists for independent reviews of diagnoses, medical reports, and treatment options through AVP DigiCare's specialist network.",
  alternates: { canonical: "/second-opinion" },
};

export default function SecondOpinionPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Second Opinion" }]} />

      <PageHeader
        kicker="Service 09 · Specialist Doctor Network"
        title="Expert Medical Opinions. Greater Clarity. Better-Informed Decisions."
        description="Connect with qualified medical specialists for independent reviews of diagnoses, medical reports and treatment options through AVP DigiCare's specialist doctor network."
      >
        <Link
          href="#patient-enquiry"
          className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Request Second Opinion <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/medical-disclaimer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-navy-700 hover:border-teal-500"
        >
          Clinical &amp; Privacy Governance
        </Link>
      </PageHeader>

      <section className="bg-surface py-16">
        <div className="container-corporate grid items-start gap-10 lg:grid-cols-12">
          <MotionReveal className="space-y-8 lg:col-span-7">
            {/* Specialities */}
            <div className="rounded-2xl border border-border bg-white p-7 shadow-card">
              <div className="flex items-center gap-2.5">
                <Stethoscope className="h-5 w-5 text-teal-600" />
                <h2 className="font-heading text-2xl font-bold text-navy-700">
                  Proposed Medical Specialities
                </h2>
              </div>
              <p className="mt-2 text-sm text-ink-muted">
                Specialist categories supported by our network, subject to active credential
                verification and practitioner availability:
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {SECOND_OPINION_SPECIALTIES.map((sp) => (
                  <div
                    key={sp}
                    className="rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-navy-700"
                  >
                    {sp}
                  </div>
                ))}
                <div className="rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm font-medium text-ink-muted">
                  Other verified specialities
                </div>
              </div>
            </div>

            {/* 5-step process */}
            <div className="rounded-2xl border border-border bg-white p-7 shadow-card">
              <h2 className="font-heading text-2xl font-bold text-navy-700">
                Second Opinion Process
              </h2>
              <ol className="mt-5 space-y-4">
                {SECOND_OPINION_STEPS.map((item) => (
                  <li key={item.step} className="flex items-start gap-4 border-b border-border/60 pb-4 last:border-0 last:pb-0">
                    <span className="font-heading text-base font-bold text-teal-600">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-navy-700">{item.title}</h3>
                      <p className="mt-1 text-sm text-ink-muted">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Verified Doctor Roster Status */}
            <div className="rounded-2xl border border-border bg-white p-7 shadow-card">
              <div className="flex items-center gap-2.5">
                <Lock className="h-5 w-5 text-teal-600" />
                <h2 className="font-heading text-xl font-bold text-navy-700">
                  Specialist Credentialing &amp; Patient Privacy
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Individual doctor profiles, qualifications, and medical council registrations are
                published only after direct credential verification and written practitioner
                onboarding approval. Patient records are handled strictly under informed consent
                and applicable Indian privacy and telemedicine standards, and are never exposed
                publicly.
              </p>
            </div>

            {/* Medical Disclaimer */}
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div className="space-y-1.5">
                <p className="font-bold">Important Medical &amp; Emergency Care Disclaimer</p>
                <p>
                  AVP DigiCare Consulting Services is not a medical practitioner and does not
                  provide emergency or primary care. Second opinions are provided solely by
                  qualified, registered doctors exercising independent clinical judgement; AI-generated
                  content is never presented as a medical opinion. In any medical emergency, seek
                  immediate in-person hospital care.
                </p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-5">
            <div id="patient-enquiry">
              <EnquiryForm
                defaultService="Specialist Doctor Network & Second Opinion"
                sourcePage="/second-opinion"
                title="Patient Second Opinion Enquiry"
                subtitle="Submit your enquiry to coordinate an independent specialist consultation."
              />
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
