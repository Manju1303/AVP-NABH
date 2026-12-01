"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Cpu,
  FileCheck2,
  GraduationCap,
  Layers,
  Megaphone,
  ShieldCheck,
  Signpost,
  Stethoscope,
} from "lucide-react";
import { LeadershipCard } from "@/components/sections/leadership-card";
import {
  HeroDepthFrame,
  MotionReveal,
  StaggerGrid,
  StaggerItem,
  TiltCard3D,
} from "@/components/ui/motion-primitives";
import {
  EMPANELMENT_GROUPS,
  ENGAGEMENT_SCOPES,
  LEADERSHIP_TEAM,
  NINE_SERVICES,
  SECOND_OPINION_SPECIALTIES,
  SECOND_OPINION_STEPS,
  WHY_AVP_DIFFERENTIATORS,
  WORKING_APPROACH,
} from "@/lib/site-data";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  FileCheck2,
  Building2,
  Layers,
  Cpu,
  Megaphone,
  GraduationCap,
  Signpost,
  Stethoscope,
};

export function HomepageClient() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const reduce = useReducedMotion();

  return (
    <div className="overflow-x-clip">
      {/* SECTION 01 — HERO */}
      <section className="border-b border-border bg-white">
        <div className="container-corporate py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">
                HEALTHCARE CONSULTING &nbsp;|&nbsp; SUPPORT &nbsp;|&nbsp; TECHNOLOGY
              </p>
              <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.12] text-navy-700 sm:text-5xl lg:text-[3.35rem]">
                Complete Healthcare Solutions. One Trusted Partner.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                From hospital accreditation and insurance empanelment to technology transformation and
                specialist medical opinions, AVP DigiCare supports the evolving needs of healthcare.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-navy-700 px-6 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-md"
                >
                  Explore Our Services <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact#consultation"
                  className="inline-flex h-12 items-center gap-2 rounded-lg border border-navy-200 bg-white px-6 text-sm font-semibold text-navy-700 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-600"
                >
                  Talk to Our Team
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <HeroDepthFrame>
                <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
                  <img
                    src={`${basePath}/images/hero-healthcare.jpg`}
                    alt="Healthcare executives and clinical leaders consulting inside a modern hospital facility"
                    className="h-[320px] w-full object-cover sm:h-[420px]"
                  />
                </div>
              </HeroDepthFrame>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — COMPANY INTRODUCTION */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <HeroDepthFrame>
                <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                  <img
                    src={`${basePath}/images/nabh-consulting.jpg`}
                    alt="Hospital quality consultants reviewing accreditation and compliance documentation"
                    className="h-[280px] w-full object-cover sm:h-[340px]"
                  />
                </div>
              </HeroDepthFrame>
            </MotionReveal>
            <MotionReveal delay={0.1} className="lg:col-span-7">
              <div className="h-0.5 w-12 bg-gold-400" />
              <h2 className="mt-5 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                Your Partner in Healthcare Transformation.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
                AVP DigiCare Consulting Services supports hospitals, nursing homes, clinics,
                diagnostic centres, and healthcare leaders with quality accreditation, insurance
                empanelment, operational management, hospital support systems, healthcare software,
                and independent specialist medical second opinions.
              </p>
              <div className="mt-6">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 transition-colors hover:text-teal-700"
                >
                  About AVP DigiCare <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SECTION 03 — THREE MAIN BUSINESS PILLARS */}
      <section className="border-y border-border bg-white py-16 lg:py-20">
        <div className="container-corporate">
          <StaggerGrid className="grid gap-8 md:grid-cols-3">
            {[
              {
                num: "01",
                icon: ShieldCheck,
                title: "Healthcare Consulting & Empanelment",
                desc: "NABH, NABL, and QCI quality guidance paired with TPA, insurer, government scheme, and ROHINI empanelment support.",
                href: "/insurance-empanelment",
              },
              {
                num: "02",
                icon: Cpu,
                title: "Hospital Support & Technology Solutions",
                desc: "Operational workflows, compliance coordination, staff training, signage, HMS/ERP systems, and healthcare digital growth.",
                href: "/hospital-support",
              },
              {
                num: "03",
                icon: Stethoscope,
                title: "Specialist Doctors & Second Opinions",
                desc: "Structured access to qualified medical specialists for independent reviews of diagnoses, reports, and treatment options.",
                href: "/second-opinion",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.num}>
                  <TiltCard3D className="group flex flex-col justify-between rounded-2xl border border-border bg-surface/60 p-7 shadow-card transition-shadow duration-300 hover:border-teal-300 hover:bg-white hover:shadow-card-hover">
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-6 w-6 text-teal-600 transition-transform duration-300 group-hover:scale-110" />
                        <span className="font-heading text-xs font-bold tracking-widest text-ink-subtle">
                          PILLAR {pillar.num}
                        </span>
                      </div>
                      <h3 className="mt-5 font-heading text-xl font-bold text-navy-700">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{pillar.desc}</p>
                    </div>
                    <div className="mt-6 border-t border-border pt-4">
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition-colors hover:text-teal-600"
                      >
                        Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </TiltCard3D>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 04 — OUR SERVICES (9 DIVISIONS) */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-corporate">
          <MotionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="h-0.5 w-12 bg-teal-500" />
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                Our Nine Service Divisions
              </h2>
              <p className="mt-3 text-base text-ink-muted">
                Organised capabilities across hospital quality, empanelment, operations,
                infrastructure, technology, and specialist medical consultation.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >
              Complete Service Directory <ArrowRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NINE_SERVICES.map((svc) => {
              const Icon = ICON_MAP[svc.icon] || ShieldCheck;
              return (
                <StaggerItem key={svc.slug}>
                  <TiltCard3D className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-card transition-shadow duration-300 hover:border-teal-300 hover:shadow-card-hover">
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-6 w-6 text-teal-600 transition-transform duration-300 group-hover:scale-110" />
                        <span className="font-heading text-xs font-semibold text-ink-subtle">
                          {svc.number}
                        </span>
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-bold text-navy-700">
                        {svc.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{svc.summary}</p>
                    </div>
                    <div className="mt-5 border-t border-border pt-4">
                      <Link
                        href={svc.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
                      >
                        Explore Service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </TiltCard3D>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 05 — HOSPITAL EMPANELMENT & ACCREDITATION */}
      <section className="border-y border-border bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid gap-10 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <div className="h-0.5 w-12 bg-gold-400" />
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                Hospital Empanelment &amp; Accreditation Support
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                Navigate accreditation standards and cashless panel requirements with structured
                documentation, eligibility assessments, portal submissions, and inspection
                preparation.
              </p>

              <div className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm text-ink">
                {[
                  "NABH, NABL & QCI Quality Readiness",
                  "TPA & Insurance Company Empanelment",
                  "Ayushman Bharat PM-JAY, CGHS, ECHS, ESIC & DGHS",
                  "GIC, GIPSA Panels & ROHINI Registration",
                  "Application Preparation & Inspection Support",
                ].map((line) => (
                  <div key={line} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-teal-600" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/insurance-empanelment"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  Empanelment &amp; Insurance <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/nabh-accreditation"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-navy-700 transition hover:-translate-y-0.5 hover:border-teal-500"
                >
                  Accreditation &amp; Quality
                </Link>
              </div>
            </MotionReveal>

            <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {EMPANELMENT_GROUPS.map((grp) => (
                <StaggerItem key={grp.id}>
                  <TiltCard3D intensity={4} className="group rounded-2xl border border-border bg-surface p-6 shadow-card transition-shadow hover:border-teal-300 hover:bg-white hover:shadow-card-hover">
                    <h3 className="font-heading text-base font-bold text-navy-700">{grp.title}</h3>
                    <p className="mt-1 text-xs text-ink-muted">{grp.summary}</p>
                    <ul className="mt-4 space-y-1.5 text-xs text-ink">
                      {grp.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </TiltCard3D>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
          <p className="mt-8 text-xs text-ink-subtle">
            Note: Accreditation and empanelment approvals are determined independently by the
            respective accrediting bodies, insurers, TPAs, or government authorities.
          </p>
        </div>
      </section>

      {/* SECTION 06 — HOSPITAL SUPPORT & SOLUTIONS */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-6">
              <HeroDepthFrame>
                <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                  <img
                    src={`${basePath}/images/hospital-operations.jpg`}
                    alt="Modern hospital administration office and architectural corridor"
                    className="h-[300px] w-full object-cover sm:h-[380px]"
                  />
                </div>
              </HeroDepthFrame>
            </MotionReveal>
            <MotionReveal delay={0.1} className="lg:col-span-6">
              <div className="h-0.5 w-12 bg-teal-500" />
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                Supporting Hospitals Beyond Accreditation.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Reliable hospital performance requires everyday coordination across administration,
                statutory safety, workforce readiness, and facility wayfinding.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm font-medium text-navy-700">
                {[
                  "Operations & Workflow",
                  "Documentation Assistance",
                  "Regulatory Compliance",
                  "Infrastructure Planning",
                  "Staff Training & HR",
                  "Administrative Support",
                  "Wayfinding & Safety Signage",
                  "Quality Improvement",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg border border-border bg-white px-3.5 py-2.5 transition duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-sm"
                  >
                    <Check className="h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  href="/hospital-support"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Explore Integrated Hospital Support <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SECTION 07 — HEALTHCARE TECHNOLOGY */}
      <section className="border-y border-border bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-6">
              <div className="h-0.5 w-12 bg-gold-400" />
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                Technology That Moves Healthcare Forward.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Led by <strong className="text-navy-700">Manjunath K</strong> (Head — IT Solutions
                &amp; Healthcare Technology), our technology division delivers software and cloud
                infrastructure aligned with clinical and administrative workflows across hospitals,
                clinics, and diagnostic centres.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm font-medium text-navy-700">
                {[
                  "HMS and Hospital ERP",
                  "Custom Hospital Software",
                  "Web & Mobile Applications",
                  "AI Workflow Automation",
                  "Digital Transformation",
                  "Analytics & IT Support",
                ].map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-2.5 transition duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:shadow-sm"
                  >
                    <Cpu className="h-4 w-4 shrink-0 text-teal-600" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7">
                <Link
                  href="/it-solutions"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  Explore IT Solutions <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>
            <MotionReveal delay={0.1} className="lg:col-span-6">
              <HeroDepthFrame>
                <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
                  <img
                    src={`${basePath}/images/healthcare-tech.jpg`}
                    alt="Healthcare IT workstation with clinical analytics and telemedicine equipment"
                    className="h-[300px] w-full object-cover sm:h-[380px]"
                  />
                </div>
              </HeroDepthFrame>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SECTION 08 — SECOND OPINION DOCTOR NETWORK */}
      <section className="bg-navy-700 py-16 text-white lg:py-24">
        <div className="container-corporate">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                Specialist Medical Network
              </p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
                Expertise That Helps You Make Informed Decisions.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                Connect with qualified medical specialists for independent reviews of diagnoses,
                medical reports, and treatment options through AVP DigiCare&apos;s specialist
                doctor network.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                  Proposed Medical Specialities
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SECOND_OPINION_SPECIALTIES.map((sp) => (
                    <span
                      key={sp}
                      className="rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100 transition hover:border-teal-300/60 hover:bg-white/15"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/second-opinion"
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-400"
                >
                  Explore Second Opinion <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact#consultation"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Patient Enquiry
                </Link>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.12} className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-navy-800/70 p-6 shadow-2xl sm:p-8">
                <h3 className="font-heading text-lg font-bold text-white">Second Opinion Process</h3>
                <ol className="mt-5 space-y-4">
                  {SECOND_OPINION_STEPS.map((st) => (
                    <li
                      key={st.step}
                      className="flex items-start gap-4 rounded-xl p-2 transition-colors hover:bg-white/5"
                    >
                      <span className="font-heading text-sm font-bold text-gold-300">{st.step}</span>
                      <div>
                        <p className="text-sm font-semibold text-white">{st.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{st.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-300">
                  AVP DigiCare is not a medical practitioner and does not provide emergency care.
                  Specialist profiles and clinical consultations operate only with credential-verified
                  registered practitioners under Indian telemedicine and consent guidelines.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SECTION 09 — WHY AVP DIGICARE */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <MotionReveal className="max-w-2xl">
            <div className="h-0.5 w-12 bg-teal-500" />
            <h2 className="mt-4 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
              Why Healthcare Leaders Work With AVP DigiCare
            </h2>
          </MotionReveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_AVP_DIFFERENTIATORS.map((item) => (
              <StaggerItem key={item.title}>
                <TiltCard3D intensity={4} className="group rounded-2xl border border-border bg-surface/60 p-6 shadow-card transition-shadow hover:border-teal-300 hover:bg-white hover:shadow-card-hover">
                  <Check className="h-5 w-5 text-teal-600 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy-700">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </TiltCard3D>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 10 — OUR WORKING APPROACH */}
      <section className="border-y border-border bg-surface py-16 lg:py-24">
        <div className="container-corporate">
          <MotionReveal className="max-w-2xl">
            <div className="h-0.5 w-12 bg-gold-400" />
            <h2 className="mt-4 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
              Our Working Approach
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              A structured four-step engagement model from initial review through ongoing improvement.
            </p>
          </MotionReveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-4">
            {WORKING_APPROACH.map((stage, idx) => (
              <StaggerItem key={stage.step}>
                <TiltCard3D intensity={4} className="group relative rounded-2xl border border-border bg-white p-6 shadow-card transition-shadow hover:border-teal-300 hover:shadow-card-hover">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-2xl font-extrabold text-teal-600">
                      {stage.step}
                    </span>
                    {idx < WORKING_APPROACH.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 text-ink-subtle transition-transform group-hover:translate-x-1 md:block" />
                    )}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy-700">{stage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{stage.description}</p>
                </TiltCard3D>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 11 — LEADERSHIP */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-corporate">
          <MotionReveal className="max-w-2xl">
            <div className="h-0.5 w-12 bg-teal-500" />
            <h2 className="mt-4 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
              Leadership
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Guided by healthcare quality, operational, and technology engineering leaders.
            </p>
          </MotionReveal>

          <StaggerGrid className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_TEAM.map((leader) => (
              <StaggerItem key={leader.name}>
                <LeadershipCard leader={leader} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 12 — SELECTED PROJECTS / ENGAGEMENT SCOPES */}
      <section className="border-t border-border bg-surface py-16 lg:py-24">
        <div className="container-corporate">
          <MotionReveal className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="h-0.5 w-12 bg-gold-400" />
              <h2 className="mt-4 font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                Selected Engagement Areas
              </h2>
              <p className="mt-3 text-sm text-ink-muted sm:text-base">
                Representative advisory scopes delivered across hospitals and healthcare
                institutions. Client-named case studies are published only with formal client
                approval.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >
              View Projects Page <ArrowRight className="h-4 w-4" />
            </Link>
          </MotionReveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {ENGAGEMENT_SCOPES.map((proj) => (
              <StaggerItem key={proj.title}>
                <TiltCard3D intensity={4} className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-card transition-shadow hover:border-teal-300 hover:shadow-card-hover">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                      {proj.category}
                    </p>
                    <h3 className="mt-2 font-heading text-lg font-bold text-navy-700">
                      {proj.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{proj.description}</p>
                  </div>
                  <ul className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs text-ink">
                    {proj.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard3D>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 13 — FINAL CALL TO ACTION */}
      <section className="border-t border-border bg-white py-16 lg:py-20">
        <div className="container-corporate">
          <MotionReveal>
            <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-border bg-surface p-8 shadow-card sm:p-12 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-heading text-3xl font-bold text-navy-700 sm:text-4xl">
                  Let&apos;s Make Healthcare Better Together.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  Connect with AVP DigiCare to explore practical healthcare consulting, hospital
                  support and technology solutions.
                </p>
              </div>
              <Link
                href="/contact#consultation"
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-lg bg-navy-700 px-7 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-md"
              >
                Talk to Our Team <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
