"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  FileCheck2,
  HeartPulse,
  Hospital,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  ShieldCheck,
  Signpost,
  Stethoscope,
  Users,
} from "lucide-react";
import {
  EIGHT_SERVICES,
  HOW_WE_WORK_STEPS,
  IT_SOLUTIONS_CAPABILITIES,
  LEADERSHIP_TEAM,
  NABH_SPOTLIGHT_ITEMS,
  SECOND_OPINION_SAFEGUARDS,
  SECOND_OPINION_SPECIALTIES,
  TRUST_AREAS,
} from "@/lib/site-data";
import { useApp } from "@/components/providers/app-provider";
import { MotionReveal, StaggerGrid, StaggerItem } from "@/components/ui/motion-primitives";
import { LeadershipCard } from "@/components/sections/leadership-card";
import { EnquiryForm } from "@/components/forms/enquiry-form";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const TRUST_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Building2,
  FileCheck2,
  Cpu,
  ClipboardCheck,
  Stethoscope,
};

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Building2,
  FileCheck2,
  HeartPulse,
  Megaphone,
  Cpu,
  Users,
  Signpost,
};

export function HomepageClient() {
  const { settings } = useApp();
  const reduce = useReducedMotion();

  return (
    <div className="bg-brand-warm text-ink">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-brand-soft/65 via-white to-brand-blue/55">
        {/* Subtle decorative background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-teal/8 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-brand-blue blur-3xl"
        />

        <div className="container-corporate relative py-16 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Editorial Copy Column */}
            <motion.div
              className="lg:col-span-6"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
                AVP DigiCare Consulting Services
              </p>
              <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
                Advancing Healthcare Through Quality, Technology &amp; Expertise.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-subtle sm:text-lg">
                Empowering hospitals and healthcare providers with accreditation guidance,
                operational excellence, insurance support and intelligent healthcare technology.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact#enquiry"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-teal"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-6 py-3.5 text-sm font-semibold text-brand-deep transition-all hover:border-brand-teal hover:bg-brand-soft/45"
                >
                  Explore Our Services
                </Link>
              </div>
            </motion.div>

            {/* Layered Visual & Floating Capability UI */}
            <motion.div
              className="relative lg:col-span-6"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative rounded-3xl border border-border bg-white p-3 shadow-lift">
                <div className="overflow-hidden rounded-2xl bg-brand-soft/40">
                  <img
                    src={`${basePath}/images/hero-healthcare.jpg`}
                    alt="Healthcare executive boardroom and digital consulting environment at AVP DigiCare"
                    className="h-[340px] w-full object-cover sm:h-[420px]"
                  />
                </div>

                {/* Refined Floating UI Card Top Left */}
                <div className="mt-3 grid gap-3 sm:mt-0 sm:grid-cols-2 md:block">
                  <div className="rounded-xl border border-border bg-white/95 p-3.5 shadow-card backdrop-blur-sm md:absolute md:-left-6 md:top-10 md:w-56">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand-deep">
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-heading text-xs font-bold text-ink">
                          Quality &amp; Empanelment
                        </p>
                        <p className="text-[11px] text-ink-subtle">
                          SOPs, Audits &amp; TPA Readiness
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Refined Floating UI Card Bottom Right */}
                  <div className="rounded-xl border border-border bg-white/95 p-3.5 shadow-card backdrop-blur-sm md:absolute md:-right-4 md:bottom-10 md:w-60">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue text-brand-deep">
                        <Cpu className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-heading text-xs font-bold text-ink">
                          Healthcare IT &amp; Second Opinions
                        </p>
                        <p className="text-[11px] text-ink-subtle">
                          Workflow Systems &amp; Specialist Desk
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & EXPERTISE STRIP */}
      <section className="border-b border-border bg-white py-8">
        <div className="container-corporate">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {TRUST_AREAS.map((area) => {
              const Icon = TRUST_ICONS[area.icon] || ShieldCheck;
              return (
                <div
                  key={area.label}
                  className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-brand-warm px-3.5 py-3"
                >
                  <Icon className="h-4 w-4 shrink-0 text-brand-teal" />
                  <span className="font-heading text-xs font-semibold text-ink">
                    {area.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES GRID (ALL 8 DIVISIONS) */}
      <section className="section-pad bg-brand-warm">
        <div className="container-corporate">
          <MotionReveal className="max-w-2xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
              Service Portfolio
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Comprehensive Solutions for Better Healthcare.
            </h2>
            <p className="mt-3 text-base text-ink-subtle">
              Integrated consulting, empanelment, hospital operations, training, signage, digital
              technology, and specialist clinical review under one accountable roof.
            </p>
          </MotionReveal>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EIGHT_SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.icon] || ShieldCheck;
              return (
                <StaggerItem key={svc.id}>
                  <Link
                    href={svc.href}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/50 hover:shadow-card-hover"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-deep transition-colors group-hover:bg-brand-deep group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-heading text-xs font-bold text-ink-subtle/70">
                          {svc.number}
                        </span>
                      </div>

                      <h3 className="mt-5 font-heading text-lg font-bold leading-snug text-ink group-hover:text-brand-deep">
                        {svc.shortTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-subtle">{svc.summary}</p>
                    </div>

                    <div className="mt-5 flex items-center gap-1.5 border-t border-border/70 pt-4 text-xs font-semibold text-brand-deep">
                      <span>Explore Division</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. NABH & QUALITY CONSULTING SPOTLIGHT */}
      <section className="section-pad border-y border-border bg-brand-sage/25">
        <div className="container-corporate">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Visual Checklist & Photography */}
            <MotionReveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-card sm:p-7">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={`${basePath}/images/nabh-consulting.jpg`}
                    alt="Healthcare quality consulting and NABH documentation review"
                    className="h-56 w-full object-cover"
                  />
                </div>
                <div className="mt-6">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-teal">
                    Hospital Quality Readiness Framework
                  </p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {NABH_SPOTLIGHT_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </MotionReveal>

            {/* Editorial Copy */}
            <MotionReveal className="lg:col-span-6" delay={0.08}>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
                Accreditation &amp; Quality Division
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Building Excellence in Healthcare Quality.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-subtle">
                From Pre-Entry and Entry-Level readiness to full hospital quality management systems,
                SOP authoring, infection control protocols, and mock assessments, we help hospital
                teams embed measurable patient-safety practices into daily routines.
              </p>

              <div className="mt-6 rounded-xl border border-brand-teal/20 bg-white p-4 text-xs leading-relaxed text-ink-subtle">
                <strong className="font-semibold text-ink">Independence Disclaimer:</strong> AVP
                DigiCare provides independent quality advisory, documentation, and compliance
                preparation. We do not claim official affiliation with NABH, NABL, or QCI, nor do we
                guarantee statutory certification outcomes.
              </div>

              <div className="mt-7">
                <Link
                  href="/services#nabh"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal"
                >
                  Explore NABH Consulting
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 5. HEALTHCARE IT SOLUTIONS SPOTLIGHT */}
      <section className="section-pad bg-gradient-to-br from-brand-blue via-white to-brand-soft/65">
        <div className="container-corporate">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Editorial Copy */}
            <MotionReveal className="lg:col-span-6">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
                IT Solutions &amp; Healthcare Technology
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Technology That Moves Healthcare Forward.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-subtle">
                Custom hospital web portals, clinical and administrative workflow automation, audit
                documentation software, analytics dashboards, and telemedicine readiness engineered
                for real-world healthcare teams.
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {IT_SOLUTIONS_CAPABILITIES.slice(0, 6).map((cap) => (
                  <div
                    key={cap}
                    className="flex items-start gap-2.5 rounded-xl border border-border bg-white/90 px-3.5 py-2.5 text-sm text-ink"
                  >
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  href="/it-solutions"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal"
                >
                  Discuss Your IT Requirements
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>

            {/* SaaS-Style Healthcare Capability Console Preview + Image */}
            <MotionReveal className="lg:col-span-6" delay={0.08}>
              <div className="rounded-3xl border border-border bg-white p-6 shadow-lift">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-brand-teal" />
                    <span className="font-heading text-sm font-bold text-ink">
                      AVP Healthcare Systems Architecture
                    </span>
                  </div>
                  <span className="rounded-md bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand-deep">
                    Modular Stack
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl">
                  <img
                    src={`${basePath}/images/healthcare-tech.jpg`}
                    alt="Modern hospital technology workstation and clinical workflow systems"
                    className="h-52 w-full object-cover"
                  />
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-brand-warm p-3.5">
                    <p className="font-heading text-xs font-bold text-brand-deep">
                      Hospital Operations &amp; HMS
                    </p>
                    <p className="mt-1 text-xs text-ink-subtle">
                      Patient intake, OPD/IPD coordination, billing &amp; reporting workflows.
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-brand-warm p-3.5">
                    <p className="font-heading text-xs font-bold text-brand-deep">
                      Compliance &amp; Audit Dashboards
                    </p>
                    <p className="mt-1 text-xs text-ink-subtle">
                      Centralised SOP repositories, inspection checklists &amp; role access.
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 6. SECOND OPINION & SPECIALIST DOCTOR NETWORK */}
      <section className="section-pad border-y border-border bg-brand-blue/60">
        <div className="container-corporate">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
                Clinical Advisory Network
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Expert Perspectives. Better-Informed Decisions.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-subtle">
                Access an independent multispecialty specialist doctor network for structured second
                opinions on complex diagnoses, treatment plans, and surgical options.
              </p>

              <div className="mt-6 space-y-3">
                {SECOND_OPINION_SAFEGUARDS.slice(0, 3).map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-border bg-white p-4"
                  >
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                    <div>
                      <p className="font-heading text-sm font-bold text-ink">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-subtle">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  href="/second-opinion"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-teal"
                >
                  Explore Second Opinion Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>

            <MotionReveal className="lg:col-span-7" delay={0.08}>
              <div className="rounded-3xl border border-border bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-2.5 border-b border-border pb-4">
                  <Stethoscope className="h-5 w-5 text-brand-teal" />
                  <h3 className="font-heading text-lg font-bold text-ink">
                    Multispeciality Review Coverage
                  </h3>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {SECOND_OPINION_SPECIALTIES.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-brand-warm px-4 py-3 text-sm font-medium text-ink"
                    >
                      <HeartPulse className="h-4 w-4 shrink-0 text-brand-teal" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs leading-relaxed text-ink-subtle">
                  Second-opinion reviews are advisory only and do not constitute emergency care or
                  replace ongoing supervision by a treating physician.
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 7. ABOUT AVP DIGICARE */}
      <section className="section-pad bg-white">
        <div className="container-corporate">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-border bg-brand-warm p-3 shadow-card">
                <img
                  src={`${basePath}/images/hospital-operations.jpg`}
                  alt="Hospital administration and multidisciplinary healthcare operations consulting"
                  className="h-80 w-full rounded-2xl object-cover"
                />
              </div>
            </MotionReveal>

            <MotionReveal className="lg:col-span-7" delay={0.08}>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
                About AVP DigiCare
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Bringing Healthcare Expertise and Technology Together.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-subtle">
                Hospital owners and administrators face simultaneous demands across quality
                standards, insurance empanelment, staffing, compliance, and digital transformation.
                AVP DigiCare unifies practical hospital consulting with purpose-built technology so
                organisations do not have to coordinate fragmented vendors.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-subtle">
                We partner with multispeciality hospitals, small and medium hospitals, nursing
                homes, clinics, and diagnostic centres across India, alongside a structured
                specialist second-opinion network for patients and families.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-brand-warm px-5 py-3 text-sm font-semibold text-brand-deep transition-colors hover:border-brand-teal hover:bg-brand-soft/60"
                >
                  Read Our Philosophy
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* 8. LEADERSHIP TEAM */}
      <section className="section-pad border-y border-border bg-brand-warm">
        <div className="container-corporate">
          <MotionReveal className="max-w-2xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
              Leadership
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Meet the People Behind AVP DigiCare.
            </h2>
            <p className="mt-3 text-base text-ink-subtle">
              Multidisciplinary stewardship spanning hospital advisory, clinical excellence, and
              healthcare software engineering.
            </p>
          </MotionReveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {LEADERSHIP_TEAM.map((leader) => (
              <StaggerItem key={leader.name}>
                <LeadershipCard leader={leader} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 9. HOW WE WORK SECTION */}
      <section className="section-pad bg-white">
        <div className="container-corporate">
          <MotionReveal className="max-w-2xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
              Consulting Methodology
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Structured Engagement From Assessment to Execution.
            </h2>
          </MotionReveal>

          <div className="relative mt-12">
            {/* Connecting Line on Desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-9 hidden h-0.5 bg-gradient-to-r from-brand-soft via-brand-teal/40 to-brand-soft lg:block"
            />
            <StaggerGrid className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_WE_WORK_STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="h-full rounded-2xl border border-border bg-brand-warm p-6 shadow-soft transition-all hover:border-brand-teal/40 hover:bg-white hover:shadow-card">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-deep font-heading text-sm font-extrabold text-white shadow-sm">
                      {item.step}
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-subtle">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 10. CONTACT & CONSULTATION SECTION */}
      <section
        id="contact-consultation"
        className="section-pad border-t border-border bg-gradient-to-b from-brand-soft/45 to-brand-warm"
      >
        <div className="container-corporate">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-5">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
                Start a Conversation
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Let&apos;s Build Better Healthcare Together.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-subtle">
                Whether your organisation is preparing for accreditation, expanding insurance
                empanelment, modernising IT workflows, or requesting a specialist second opinion,
                reach out to our consulting desk.
              </p>

              <div className="mt-7 space-y-4 rounded-2xl border border-border bg-white p-6 shadow-soft">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-ink-subtle">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-ink">{settings.office_address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-ink-subtle">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="mt-0.5 block text-sm font-semibold text-brand-deep hover:text-brand-teal"
                    >
                      {settings.contact_email}
                    </a>
                  </div>
                </div>
                {settings.primary_phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                    <div>
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-ink-subtle">
                        Telephone
                      </p>
                      <a
                        href={`tel:${settings.primary_phone}`}
                        className="mt-0.5 block text-sm font-semibold text-brand-deep hover:text-brand-teal"
                      >
                        {settings.primary_phone}
                      </a>
                    </div>
                  </div>
                )}
                <div className="border-t border-border pt-4">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle">
                    <Hospital className="h-4 w-4 shrink-0 text-brand-teal" />
                    <span>
                      Serving multispeciality hospitals, clinics, nursing homes &amp; diagnostic
                      centres.
                    </span>
                  </div>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal className="lg:col-span-7" delay={0.08}>
              <EnquiryForm sourcePage="/" />
            </MotionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
