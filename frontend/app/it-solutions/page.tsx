import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, CheckCircle2, Cpu, Globe, Linkedin, Mail } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { MotionReveal } from "@/components/ui/motion-primitives";
import { IT_SOLUTIONS_CAPABILITIES, LEADERSHIP_TEAM } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "IT Solutions & Healthcare Technology",
  description:
    "Hospital web portals, HMS workflow digitalisation, audit tracking, analytics dashboards, telemedicine readiness, and AI-assisted healthcare automation led by Manjunath K.",
  alternates: { canonical: "/it-solutions" },
};

export default function ItSolutionsPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const techHead = LEADERSHIP_TEAM[2];

  return (
    <div className="bg-brand-warm text-ink">
      <Breadcrumbs items={[{ label: "IT Solutions" }]} />

      <PageHeader
        kicker="Healthcare Technology Division"
        title="Technology That Moves Healthcare Forward."
        description="Custom hospital portals, clinical and administrative workflow software, quality documentation tracking, analytics dashboards, and AI-assisted operational automation."
      >
        <Link
          href="#it-enquiry"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-teal"
        >
          Discuss Your IT Requirements
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHeader>

      <section className="bg-gradient-to-br from-brand-blue/60 via-white to-brand-soft/45 py-16">
        <div className="container-corporate grid items-start gap-10 lg:grid-cols-12">
          {/* Left Capabilities + Visual */}
          <MotionReveal className="space-y-8 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-border bg-white p-3 shadow-card">
              <img
                src={`${basePath}/images/healthcare-tech.jpg`}
                alt="Healthcare software systems and clinical workflow workstation"
                className="h-64 w-full rounded-2xl object-cover sm:h-72"
              />
            </div>

            <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
              <div className="flex items-center gap-2.5 border-b border-border pb-4">
                <Cpu className="h-5 w-5 text-brand-teal" />
                <h2 className="font-heading text-xl font-bold text-ink">
                  Core Healthcare Technology Capabilities
                </h2>
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {IT_SOLUTIONS_CAPABILITIES.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 rounded-xl border border-border/80 bg-brand-warm p-3.5 text-sm text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Modules Overview */}
            <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
              <div className="flex items-center gap-2.5">
                <Activity className="h-5 w-5 text-brand-teal" />
                <h2 className="font-heading text-xl font-bold text-ink">
                  Designed for Hospital &amp; Clinic Realities
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-subtle">
                Every implementation is scoped cleanly to facility scale, staff usability, and
                regulatory record-keeping — avoiding bloated software Complexity while establishing
                clean role-based audit readiness.
              </p>
            </div>

            {/* Division Head Profile — Preserving Exact Verified Details */}
            {techHead && (
              <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-teal">
                  Division Leadership
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-teal/20 bg-brand-soft font-heading text-sm font-extrabold text-brand-deep">
                    {techHead.initials}
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-ink">{techHead.name}</h3>
                    <p className="text-sm font-semibold text-brand-teal">{techHead.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-subtle">{techHead.bio}</p>
                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-border pt-4">
                  {techHead.email && (
                    <a
                      href={`mailto:${techHead.email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-brand-warm px-3.5 py-2 text-xs font-semibold text-brand-deep hover:border-brand-teal"
                    >
                      <Mail className="h-3.5 w-3.5 text-brand-teal" />
                      {techHead.email}
                    </a>
                  )}
                  {techHead.portfolioUrl && (
                    <a
                      href={techHead.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-brand-warm px-3.5 py-2 text-xs font-semibold text-brand-deep hover:border-brand-teal"
                    >
                      <Globe className="h-3.5 w-3.5 text-brand-teal" />
                      Portfolio
                    </a>
                  )}
                  {techHead.linkedinUrl && (
                    <a
                      href={techHead.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-brand-warm px-3.5 py-2 text-xs font-semibold text-brand-deep hover:border-brand-teal"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-brand-teal" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            )}
          </MotionReveal>

          {/* Right Consultation Form */}
          <MotionReveal id="it-enquiry" className="scroll-mt-24 lg:col-span-5" delay={0.08}>
            <EnquiryForm
              defaultService="IT Solutions & Healthcare Technology"
              sourcePage="/it-solutions"
              title="Discuss Healthcare IT Requirements"
              subtitle="Share your hospital software, portal, or automation requirements."
            />
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
