import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock, ShieldAlert, Stethoscope } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MEDICAL_SPECIALTIES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Second Opinion & Specialist Doctor Network",
  description:
    "Secure specialist medical second-opinion platform with verified registered medical practitioners, encrypted report upload, and informed consent.",
  alternates: { canonical: "/second-opinion" },
};

export default function SecondOpinionPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Second Opinion Network" }]} />

      <section className="bg-navy-800 py-16 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            Division 06 · Specialist Medical Second Opinion
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-5xl">
            Independent Clinical Second Opinions From Verified Specialists
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            Upload diagnostic reports privately, record informed consent, and receive structured
            clinical review from qualified, admin-verified registered medical practitioners.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-400"
            >
              Find a Specialist <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/portal/patient"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              Patient Portal
            </Link>
            <Link
              href="/portal/doctor"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              Doctor Onboarding &amp; Portal
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate space-y-10">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: "1. Register & Consent",
                desc: "Create a secure patient account, review telemedicine boundaries, and log explicit informed consent.",
              },
              {
                step: "2. Select Verified Specialist",
                desc: "Browse doctors whose qualifications and medical council registrations are verified by AVP DigiCare admins.",
              },
              {
                step: "3. Upload Reports & Receive Opinion",
                desc: "Upload PDF/imaging summaries privately and track consultation status until the specialist delivers an independent written opinion.",
              },
            ].map((s) => (
              <Card key={s.step} className="p-6">
                <Stethoscope className="h-6 w-6 text-teal-600" />
                <h2 className="mt-3 font-heading text-lg font-bold text-navy-700">{s.step}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.desc}</p>
              </Card>
            ))}
          </div>

          <Card className="p-7">
            <h2 className="font-heading text-2xl font-bold text-navy-700">Proposed Medical Specialties</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-5">
              {MEDICAL_SPECIALTIES.map((spec) => (
                <Link
                  key={spec}
                  href={`/doctors?specialty=${encodeURIComponent(spec)}`}
                  className="rounded-xl border border-border bg-surface px-4 py-3 text-center text-sm font-semibold text-navy-700 hover:border-teal-500 hover:text-teal-600"
                >
                  {spec}
                </Link>
              ))}
            </div>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <div className="flex items-center gap-2 text-navy-700">
                <Lock className="h-5 w-5 text-teal-600" />
                <h3 className="font-heading text-lg font-bold">Doctor Verification &amp; Privacy</h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>Only qualified, registered medical practitioners approved by admins appear publicly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>Medical documents are stored in private access-controlled storage with audit trails.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>Never presents AI-generated text as a clinician&apos;s medical opinion.</span>
                </li>
              </ul>
            </Card>

            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-xs leading-relaxed text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div className="space-y-2">
                <p className="font-bold">Telemedicine &amp; Emergency Notice</p>
                <p>
                  This service is strictly for planned specialist second opinions and is NOT intended
                  for medical emergencies. In an emergency, visit the nearest hospital casualty
                  department immediately. Live teleconsultations activate only after clinical
                  workflows, doctor credentials, and applicable legal approvals are verified.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
