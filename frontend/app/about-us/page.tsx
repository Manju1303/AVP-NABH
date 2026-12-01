import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { LeadershipCard } from "@/components/sections/leadership-card";
import { MotionReveal, StaggerGrid, StaggerItem } from "@/components/ui/motion-primitives";
import { HOW_WE_WORK_STEPS, LEADERSHIP_TEAM } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About AVP DigiCare Consulting Services — philosophy, leadership team, integrated healthcare consulting and technology approach.",
  alternates: { canonical: "/about-us" },
};

const PHILOSOPHY_PILLARS = [
  {
    title: "Philosophy",
    text: "Clinical quality, compliant administration, and modern software systems should work together rather than in disconnected vendor silos.",
  },
  {
    title: "Mission",
    text: "Equip hospitals, nursing homes, clinics, and diagnostic centres with practical frameworks for safety, accreditation, empanelment, and growth.",
  },
  {
    title: "Vision",
    text: "Serve as a trusted multidisciplinary partner connecting healthcare institutions with dependable operations and clinical specialist clarity.",
  },
  {
    title: "Standards",
    text: "Ethical representation, strict medical confidentiality, transparent workflows, and continuous measurable improvement.",
  },
];

export default function AboutUsPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="bg-brand-warm text-ink">
      <Breadcrumbs items={[{ label: "About Us" }]} />

      <PageHeader
        kicker="About AVP DigiCare"
        title="Bringing Healthcare Expertise and Technology Together."
        description="Your complete partner in healthcare consulting, hospital empanelment, operational management, HealthTech solutions, and independent specialist second opinions."
      />

      {/* Company Overview */}
      <section className="bg-white py-16">
        <div className="container-corporate grid items-center gap-12 lg:grid-cols-12">
          <MotionReveal className="space-y-4 lg:col-span-6">
            <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
              Complete Healthcare Consulting, Support &amp; Solutions
            </h2>
            <p className="text-sm leading-relaxed text-ink-subtle sm:text-base">
              AVP DigiCare Consulting Services works with multispeciality hospitals, small and
              medium hospitals, nursing homes, clinics, and diagnostic centres across quality,
              insurance readiness, hospital operations, training, signage, digital growth, and
              healthcare software engineering.
            </p>
            <p className="text-sm leading-relaxed text-ink-subtle sm:text-base">
              Operating from Kavindapadi (Bhavani Taluk, Erode District, Tamil Nadu), our
              multidisciplinary team bridges hospital floor reality with structured governance and
              purpose-built technology.
            </p>
            <div className="flex items-start gap-2.5 pt-2 text-sm font-medium text-brand-deep">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
              <span>Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India</span>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-border bg-brand-warm p-2.5 shadow-card">
              <img
                src={`${basePath}/images/hospital-operations.jpg`}
                alt="Hospital executive consulting and clinical administration interior"
                className="h-[280px] w-full rounded-2xl object-cover sm:h-[340px]"
              />
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Philosophy, Mission, Vision, Standards */}
      <section className="border-y border-border bg-brand-warm py-16">
        <div className="container-corporate">
          <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PILLARS.map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-soft transition-colors hover:border-brand-teal/40">
                  <CheckCircle2 className="h-5 w-5 text-brand-teal" />
                  <h3 className="mt-4 font-heading text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-subtle">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-white py-16">
        <div className="container-corporate">
          <MotionReveal className="max-w-2xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
              Leadership
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-ink">
              Meet the People Behind AVP DigiCare
            </h2>
            <p className="mt-2 text-sm text-ink-subtle">
              Combined stewardship in hospital administration, clinical coordination, and HealthTech
              engineering.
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

      {/* How We Work */}
      <section className="border-t border-border bg-brand-soft/40 py-16">
        <div className="container-corporate">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
                How We Work
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                Four-Stage Execution Model
              </h2>
            </div>
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-teal"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-border bg-white p-6 shadow-soft"
              >
                <span className="font-heading text-sm font-extrabold text-brand-teal">
                  {step.step}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-subtle">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
