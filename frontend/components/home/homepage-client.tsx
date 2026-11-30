"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Cpu,
  FileCheck2,
  GraduationCap,
  Linkedin,
  Megaphone,
  ShieldCheck,
  Signpost,
  Stethoscope,
  ClipboardCheck,
  Lock,
  Sparkles,
} from "lucide-react";
import {
  CONSULTING_PROCESS,
  DRAFT_CLIENTS,
  DRAFT_PROJECTS,
  EIGHT_DIVISIONS,
  HOME_FAQS,
  LEADERSHIP_TEAM,
  MEDICAL_SPECIALTIES,
  WHY_CHOOSE_ITEMS,
} from "@/lib/site-data";
import { apiFetch } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/forms/enquiry-form";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Building2,
  FileCheck2,
  Megaphone,
  Cpu,
  Stethoscope,
  GraduationCap,
  Signpost,
};

interface PublicTestimonial {
  id: number;
  author_name: string;
  organization: string;
  role: string;
  quote: string;
  is_verified: boolean;
}

export function HomepageClient() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [testimonials, setTestimonials] = useState<PublicTestimonial[]>([]);

  useEffect(() => {
    apiFetch<PublicTestimonial[]>("/public/testimonials")
      .then((rows) => setTestimonials(rows.filter((t) => t.is_verified)))
      .catch(() => {
        // No fabricated testimonials on fallback
      });
  }, []);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-800 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url('${basePath}/images/hero-healthcare.jpg')` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-800/90 to-navy-700/75"
          aria-hidden="true"
        />

        <div className="container-corporate relative z-10 py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <Badge variant="gold" className="mb-5 border-gold-400/40 bg-gold-400/15 text-gold-200">
                AVP DigiCare Consulting Services · Tamil Nadu &amp; India
              </Badge>
              <h1 className="font-heading text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:text-[3.25rem]">
                Building Better Healthcare. Strengthening Hospital Excellence.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Professional healthcare consulting, NABH accreditation guidance, hospital technology
                solutions and specialist medical expertise for better healthcare delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/book-consultation"
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-teal-500 px-6 text-sm font-semibold text-white shadow-md transition hover:bg-teal-400"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book a Consultation
                </Link>
                <Link
                  href="/services"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                    8 Integrated Divisions
                  </p>
                  <p className="mt-1 text-sm text-slate-200">Quality, Operations &amp; HealthTech</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                    Self-Assessment Tool
                  </p>
                  <p className="mt-1 text-sm text-slate-200">Interactive NABH Gap Review</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                    Governance First
                  </p>
                  <p className="mt-1 text-sm text-slate-200">DPDP &amp; Clinical Safeguards</p>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  Healthcare Excellence. Technology. Better Patient Care.
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold text-white">
                  Where Can We Help Your Institution Today?
                </h2>
                <div className="mt-5 space-y-3">
                  <Link
                    href="/nabh-readiness-assessment"
                    className="flex items-center justify-between rounded-xl bg-white p-4 text-navy-700 transition hover:bg-teal-50"
                  >
                    <div className="flex items-center gap-3">
                      <ClipboardCheck className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="text-sm font-bold">NABH Readiness Assessment</p>
                        <p className="text-xs text-ink-muted">Preliminary gap check &amp; PDF report</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-teal-600" />
                  </Link>

                  <Link
                    href="/it-solutions"
                    className="flex items-center justify-between rounded-xl bg-white/95 p-4 text-navy-700 transition hover:bg-teal-50"
                  >
                    <div className="flex items-center gap-3">
                      <Cpu className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="text-sm font-bold">Hospital Software &amp; IT Solutions</p>
                        <p className="text-xs text-ink-muted">HMS, ERP, EMR, AI workflows &amp; Cloud</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-teal-600" />
                  </Link>

                  <Link
                    href="/second-opinion"
                    className="flex items-center justify-between rounded-xl bg-white/95 p-4 text-navy-700 transition hover:bg-teal-50"
                  >
                    <div className="flex items-center gap-3">
                      <Stethoscope className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="text-sm font-bold">Specialist Second Opinion</p>
                        <p className="text-xs text-ink-muted">Verified clinicians &amp; secure report review</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-teal-600" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-corporate">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge variant="teal">About AVP DigiCare</Badge>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                A Multidisciplinary Partner for Hospitals, Clinics &amp; Patients
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                AVP DigiCare Consulting Services brings together clinical quality advisory,
                hospital operations consulting, insurance desk structuring, healthcare technology,
                and specialist medical consultation support under one accountable governance model.
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Headquartered in Kavindapadi (Bhavani Taluk, Erode District, Tamil Nadu), our team
                supports multi-speciality hospitals, small and medium nursing homes, clinics,
                diagnostic centres, hospital administrators, and patients seeking verified medical
                second opinions.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Meet Leadership <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/nabh-consultant-tamil-nadu"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-navy-700 hover:border-teal-500"
                >
                  Regional Advisory Coverage
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {[
                {
                  title: "Multi-Speciality & Mid-Sized Hospitals",
                  desc: "NABH standards alignment, department SOPs, quality indicators, and HMS/ERP modernisation.",
                },
                {
                  title: "Clinics & Nursing Homes",
                  desc: "Practical SHCO and Entry-Level readiness, statutory signage, HR training, and billing workflows.",
                },
                {
                  title: "Diagnostic & Specialty Centres",
                  desc: "Insurance empanelment dossiers, patient outreach, appointment portals, and workflow audits.",
                },
                {
                  title: "Patients & Specialist Care",
                  desc: "Structured access to verified, registered medical practitioners for independent second opinions.",
                },
              ].map((item) => (
                <Card key={item.title} className="p-5 hover:shadow-card-hover">
                  <h3 className="font-heading text-base font-bold text-navy-700">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. EIGHT BUSINESS DIVISIONS */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-corporate">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="navy">Core Capabilities</Badge>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
              Eight Integrated Healthcare &amp; Technology Divisions
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Each division has a dedicated advisory and execution framework tailored to clinical
              quality, operational efficiency, and compliant digital transformation.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {EIGHT_DIVISIONS.map((div) => {
              const Icon = ICON_MAP[div.icon] || ShieldCheck;
              return (
                <Card
                  key={div.slug}
                  className="group flex flex-col justify-between p-6 hover:-translate-y-1 hover:border-teal-300 hover:shadow-card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-500 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-heading text-xs font-bold text-gold-600">
                        DIV {div.number}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-navy-700">
                      {div.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{div.summary}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border/70">
                    <Link
                      href={div.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 group-hover:text-teal-700"
                    >
                      Explore Division <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. NABH CONSULTING SPOTLIGHT */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border shadow-card">
                <img
                  src={`${basePath}/images/nabh-consulting.jpg`}
                  alt="Healthcare quality consultants reviewing NABH readiness protocols"
                  className="h-[340px] w-full object-cover sm:h-[400px]"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <Badge variant="teal">Division 01 Spotlight</Badge>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                Structured NABH Accreditation &amp; Quality Readiness
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Whether preparing for Entry-Level, Pre-Entry, SHCO, or Full NABH standards, our
                advisory focuses on sustainable patient safety, clean departmental SOPs, internal
                audits, and staff training—without disrupting clinical care.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-ink">
                {[
                  "Baseline gap analysis mapped to current applicable NABH programme requirements",
                  "Departmental SOPs, policy manuals, and quality indicator frameworks",
                  "Internal mock assessments, fire/infection safety drills, and corrective action plans",
                  "Interactive online NABH Readiness Assessment with downloadable preliminary PDF report",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-xl border border-border bg-surface p-3 text-xs text-ink-muted">
                Note: AVP DigiCare is an independent consulting partner. We are not affiliated with
                NABH and do not guarantee accreditation outcomes.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/nabh-readiness-assessment"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-600"
                >
                  Start NABH Self-Assessment <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/nabh-accreditation"
                  className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-navy-700 hover:border-teal-500"
                >
                  View NABH Advisory Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. IT SOLUTIONS SPOTLIGHT */}
      <section className="bg-navy-700 py-16 text-white lg:py-24">
        <div className="container-corporate">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
                Division 05 Spotlight
              </Badge>
              <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
                Healthcare IT Solutions, HMS &amp; Workflow Automation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                Modern hospitals require software designed around real clinical and administrative
                workflows. We architect and integrate Hospital Management Systems (HMS), Hospital ERP,
                EMR/EHR connectors, analytics dashboards, and secure cloud infrastructure.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Hospital Software (HMS & ERP)",
                    desc: "OPD/IPD registration, appointment queues, billing, pharmacy, and lab workflows.",
                    href: "/it-solutions/hospital-software",
                  },
                  {
                    title: "Custom Apps & Integrations",
                    desc: "Tailored patient portals, doctor apps, EMR/EHR bridges, and telemedicine modules.",
                    href: "/it-solutions/custom-software",
                  },
                  {
                    title: "AI & Workflow Automation",
                    desc: "Administrative triage assistants, document routing, and operational KPI dashboards.",
                    href: "/it-solutions/ai-automation",
                  },
                  {
                    title: "Cloud & Hospital Networking",
                    desc: "Role-based security, backup strategies, and resilient on-site/cloud infrastructure.",
                    href: "/it-solutions",
                  },
                ].map((box) => (
                  <Link
                    key={box.title}
                    href={box.href}
                    className="rounded-xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/15"
                  >
                    <h3 className="font-heading text-sm font-bold text-white">{box.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">{box.desc}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  href="/it-solutions"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-400"
                >
                  Explore Healthcare IT Solutions <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
                <img
                  src={`${basePath}/images/healthcare-tech.jpg`}
                  alt="Healthcare IT analytics and telemedicine workstation"
                  className="h-[340px] w-full object-cover sm:h-[400px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECOND OPINION SPOTLIGHT */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-corporate">
          <div className="rounded-3xl border border-border bg-white p-8 shadow-card lg:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Badge variant="teal">Division 06 · Clinical Governance First</Badge>
                <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                  Specialist Second Opinion Network
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  Our Second Opinion module enables patients to upload medical reports privately,
                  provide explicit informed consent, and request structured clinical opinions from
                  admin-verified, registered medical practitioners across 10 core specialties.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {MEDICAL_SPECIALTIES.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/doctors"
                    className="inline-flex items-center gap-2 rounded-xl bg-navy-700 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
                  >
                    Browse Specialist Directory <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/second-opinion"
                    className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold text-navy-700 hover:border-teal-500"
                  >
                    How Second Opinion Works
                  </Link>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <div className="flex items-center gap-2.5 text-navy-700">
                    <Lock className="h-5 w-5 text-teal-600" />
                    <h3 className="font-heading text-sm font-bold">Strict Clinical &amp; Privacy Safeguards</h3>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-muted">
                    <li>• Every doctor profile undergoes qualification &amp; medical registration verification before activation.</li>
                    <li>• Patient reports are stored in private encrypted storage with full access audit logs.</li>
                    <li>• AI-generated content is never presented as a doctor&apos;s medical opinion.</li>
                    <li>• Live teleconsultations activate only after clinical workflow and regulatory checks are approved.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE & 8. CONSULTING PROCESS */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Badge variant="navy">Why AVP DigiCare</Badge>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700">
                Built for Clinical Trust &amp; Measurable Execution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                We combine practical hospital floor experience with disciplined software engineering
                and transparent regulatory compliance.
              </p>
              <div className="mt-6 space-y-4">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div key={item.title} className="rounded-xl border border-border bg-surface p-4">
                    <h3 className="font-heading text-sm font-bold text-navy-700">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <Badge variant="teal">Methodology</Badge>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700">
                Our Four-Stage Consulting &amp; Delivery Process
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {CONSULTING_PROCESS.map((stage) => (
                  <Card key={stage.step} className="p-6">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-700 font-heading text-xs font-bold text-gold-300">
                      {stage.step}
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-navy-700">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{stage.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. LEADERSHIP TEAM */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-corporate">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="navy">Leadership</Badge>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
              Experienced Hospital Quality &amp; Operations Leadership
            </h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {LEADERSHIP_TEAM.map((leader) => (
              <Card key={leader.name} className="p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-navy-700">{leader.name}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-teal-600">{leader.role}</p>
                  </div>
                  {leader.linkedinUrl && (
                    <a
                      href={leader.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-navy-700 hover:border-teal-500 hover:text-teal-600"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn Profile
                    </a>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink">{leader.experienceSummary}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                  {leader.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SELECTED PROJECTS & 11. CLIENT PORTFOLIO */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge variant="gold">Provisional Portfolio</Badge>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700">
                Selected Engagements &amp; Hospital References
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-muted">
                Provisional legacy engagement references maintained in our CMS, subject to formal
                client permission and publication approval.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >
              View All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {DRAFT_PROJECTS.map((proj) => (
              <Card key={proj.slug} className="p-6 hover:shadow-card-hover">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="teal">{proj.category}</Badge>
                  <span className="text-xs font-medium text-ink-subtle">{proj.location}</span>
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-700">{proj.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{proj.summary}</p>
                <p className="mt-3 text-xs italic text-ink-subtle">{proj.status_note}</p>
                <Link
                  href={`/projects/${proj.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:underline"
                >
                  View Reference Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            ))}
          </div>

          {/* Client Portfolio Strip */}
          <div className="mt-12 rounded-2xl border border-border bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-navy-700">
                  Client Portfolio (Provisional Legacy References)
                </h3>
                <p className="text-xs text-ink-muted">
                  Displayed provisionally pending formal client approval; editable in the Admin Dashboard.
                </p>
              </div>
              <Link href="/clients" className="text-xs font-semibold text-teal-600 hover:underline">
                Full Client Directory →
              </Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {DRAFT_CLIENTS.map((client) => (
                <div
                  key={client.name}
                  className="rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-navy-700"
                >
                  <p>{client.name}</p>
                  <p className="mt-0.5 text-xs font-normal text-ink-subtle">{client.city}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. VERIFIED TESTIMONIALS */}
      <section className="bg-surface py-16">
        <div className="container-corporate">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="teal">Client Feedback</Badge>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700">
              Verified Client Testimonials
            </h2>
          </div>

          {testimonials.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <Card key={t.id} className="p-6">
                  <p className="text-sm italic leading-relaxed text-ink">“{t.quote}”</p>
                  <div className="mt-4 border-t border-border pt-3">
                    <p className="text-sm font-bold text-navy-700">{t.author_name}</p>
                    <p className="text-xs text-ink-muted">
                      {t.role}, {t.organization}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-dashed border-navy-200 bg-white p-8 text-center">
              <Sparkles className="mx-auto h-7 w-7 text-teal-600" />
              <p className="mt-3 text-sm font-semibold text-navy-700">
                Verified client testimonials are published only after written client sign-off.
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Administrators can verify and publish approved testimonials directly inside the
                protected Admin Dashboard without fabricating feedback.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 13. FAQ SECTION */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <Badge variant="navy">Questions &amp; Answers</Badge>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-xl border border-border bg-surface/60"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-bold text-navy-700 sm:text-base"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-teal-600 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-border bg-white px-5 py-4 text-sm leading-relaxed text-ink-muted">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 14. CONSULTATION ENQUIRY SECTION */}
      <section className="bg-navy-800 py-16 text-white lg:py-24">
        <div className="container-corporate">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
                Connect With Us
              </Badge>
              <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
                Request a Hospital Consulting or HealthTech Assessment
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Share your hospital&apos;s priorities—whether NABH preparation, operational workflow
                improvement, insurance desk setup, or HMS/software development—and our team will
                schedule an initial discovery call.
              </p>
              <div className="mt-6 space-y-3 rounded-2xl border border-white/15 bg-white/5 p-5 text-sm text-slate-200">
                <p>
                  <strong className="text-white">Office Location:</strong> Kavindapadi, Bhavani
                  Taluk, Erode District, Tamil Nadu, India
                </p>
                <p>
                  <strong className="text-white">Email:</strong> avpdigicare@gmail.com
                </p>
                <p className="text-xs text-slate-400">
                  All enquiries are encrypted in transit and logged with explicit consent under our
                  Privacy Policy.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 text-ink">
              <EnquiryForm
                mode="lead"
                sourcePage="/"
                title="Hospital & Technology Enquiry Form"
                subtitle="Fields marked * are required. Your details are stored securely."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
