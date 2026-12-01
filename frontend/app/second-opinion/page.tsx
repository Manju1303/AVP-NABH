import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartPulse, Lock, ShieldAlert, Stethoscope } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { MotionReveal } from "@/components/ui/motion-primitives";
import { SECOND_OPINION_SAFEGUARDS, SECOND_OPINION_SPECIALTIES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Specialist Doctor Network & Second Opinion",
  description:
    "Access qualified medical specialists for independent reviews of diagnoses, medical reports, and treatment plans through AVP DigiCare.",
  alternates: { canonical: "/second-opinion" },
};

const SECOND_OPINION_PROCESS = [
  {
    step: "01",
    title: "Enquiry & Consent Intake",
    desc: "Patients or families submit an enquiry with explicit consent for clinical record coordination.",
  },
  {
    step: "02",
    title: "Case Triage & Documentation Check",
    desc: "Relevant discharge summaries, lab diagnostics, and imaging reports are organised for review.",
  },
  {
    step: "03",
    title: "Verified Specialist Matching",
    desc: "The case is assigned to a qualified, registered specialist in the matching discipline.",
  },
  {
    step: "04",
    title: "Structured Written Second Opinion",
    desc: "The reviewing doctor evaluates submitted records and prepares an objective clinical perspective.",
  },
  {
    step: "05",
    title: "Confidential Follow-Up Guidance",
    desc: "Findings are shared confidentially to support discussions with the primary treating doctor.",
  },
];

export default function SecondOpinionPage() {
  return (
    <div className="bg-brand-warm text-ink">
      <Breadcrumbs items={[{ label: "Second Opinion" }]} />

      <PageHeader
        kicker="Specialist Doctor Network"
        title="Expert Perspectives. Better-Informed Decisions."
        description="Connect with qualified medical specialists for independent reviews of diagnoses, medical reports, and treatment options through a structured, confidential process."
      >
        <Link
          href="#second-opinion-enquiry"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-teal"
        >
          Request Second Opinion
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/medical-disclaimer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-brand-deep transition-colors hover:border-brand-teal"
        >
          Medical Disclaimer
        </Link>
      </PageHeader>

      <section className="bg-brand-blue/35 py-16">
        <div className="container-corporate grid items-start gap-10 lg:grid-cols-12">
          <MotionReveal className="space-y-8 lg:col-span-7">
            {/* Specialities */}
            <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
              <div className="flex items-center gap-2.5">
                <Stethoscope className="h-5 w-5 text-brand-teal" />
                <h2 className="font-heading text-2xl font-bold text-ink">
                  Specialist Review Coverage
                </h2>
              </div>
              <p className="mt-2 text-sm text-ink-subtle">
                Independent medical review across major clinical disciplines, subject to active
                doctor verification and specialist availability:
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {SECOND_OPINION_SPECIALTIES.map((sp) => (
                  <div
                    key={sp}
                    className="flex items-center gap-2.5 rounded-xl border border-border bg-brand-warm px-4 py-3 text-sm font-medium text-ink"
                  >
                    <HeartPulse className="h-4 w-4 shrink-0 text-brand-teal" />
                    <span>{sp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
              <h2 className="font-heading text-2xl font-bold text-ink">
                How the Second-Opinion Process Works
              </h2>
              <ol className="mt-5 space-y-4">
                {SECOND_OPINION_PROCESS.map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-4 border-b border-border/70 pb-4 last:border-0 last:pb-0"
                  >
                    <span className="font-heading text-base font-extrabold text-brand-teal">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-ink">{item.title}</h3>
                      <p className="mt-1 text-sm text-ink-subtle">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Safeguards & Mandatory Notice */}
            <div className="grid gap-4 sm:grid-cols-2">
              {SECOND_OPINION_SAFEGUARDS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-white p-5 shadow-soft"
                >
                  <Lock className="h-4 w-4 text-brand-teal" />
                  <h3 className="mt-3 font-heading text-sm font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-subtle">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <strong className="font-semibold">Emergency &amp; Clinical Boundary:</strong>{" "}
                AVP DigiCare&apos;s second-opinion coordination is not an emergency medical service.
                In urgent or life-threatening situations, visit your nearest hospital emergency
                department immediately. AI systems never generate or replace clinical doctor advice.
              </div>
            </div>
          </MotionReveal>

          <MotionReveal id="second-opinion-enquiry" className="scroll-mt-24 lg:col-span-5" delay={0.08}>
            <EnquiryForm
              defaultService="Specialist Doctor Network & Second Opinion"
              sourcePage="/second-opinion"
              title="Request a Specialist Second Opinion"
              subtitle="Confidential initial coordination form — upload no diagnostic files until consent briefing."
            />
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
