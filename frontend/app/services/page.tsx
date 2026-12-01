import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceAccordions } from "@/components/sections/service-accordions";
import { MotionReveal, StaggerGrid, StaggerItem } from "@/components/ui/motion-primitives";
import { EIGHT_SERVICES, EMPANELMENT_ACCORDION_GROUPS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services — Consulting, Empanelment, Operations & Healthcare IT",
  description:
    "Complete portfolio of AVP DigiCare Consulting Services: NABH accreditation, hospital management, TPA & insurance empanelment, digital marketing, IT solutions, specialist second opinions, training & HR, and signage.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="bg-brand-warm text-ink">
      <Breadcrumbs items={[{ label: "Services" }]} />

      <PageHeader
        kicker="Complete Service Portfolio"
        title="Comprehensive Healthcare Consulting & Technology Divisions"
        description="Structured support across hospital accreditation, management systems, TPA and insurance empanelment, clinical training, infrastructure signage, digital growth, healthcare IT, and independent second opinions."
      >
        <Link
          href="/contact#enquiry"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-teal"
        >
          Book a Consultation
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/it-solutions"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-brand-deep transition-colors hover:border-brand-teal"
        >
          Explore Healthcare IT
        </Link>
      </PageHeader>

      {/* All 8 Divisions in Clean Anchored Sections */}
      <section className="py-16">
        <div className="container-corporate space-y-8">
          <StaggerGrid className="grid gap-6 md:grid-cols-2">
            {EIGHT_SERVICES.map((svc) => (
              <StaggerItem key={svc.id}>
                <article
                  id={svc.id}
                  className="flex h-full scroll-mt-24 flex-col justify-between rounded-2xl border border-border bg-white p-7 shadow-card transition-colors hover:border-brand-teal/45"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <span className="font-heading text-xs font-bold uppercase tracking-wider text-brand-teal">
                        Division {svc.number}
                      </span>
                      {(svc.id === "it-solutions" || svc.id === "second-opinion") && (
                        <Link
                          href={svc.href}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-deep hover:text-brand-teal"
                        >
                          Dedicated Page
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>

                    <h2 className="mt-4 font-heading text-2xl font-bold text-ink">{svc.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-subtle">{svc.summary}</p>

                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {svc.offerings.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-ink">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {svc.disclaimer && (
                      <p className="mt-5 rounded-xl border border-border bg-brand-warm p-3.5 text-xs leading-relaxed text-ink-subtle">
                        {svc.disclaimer}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <Link
                      href="/contact#enquiry"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:text-brand-teal"
                    >
                      Enquire About This Division
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Empanelment & Insurance Interactive Reference Accordions */}
          <MotionReveal>
            <div className="mt-6 grid items-start gap-10 rounded-3xl border border-border bg-white p-7 shadow-card lg:grid-cols-12 lg:p-10">
              <div className="space-y-4 lg:col-span-5">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-teal">
                  Empanelment Scope
                </p>
                <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                  TPAs, Insurers, Government Panels &amp; ROHINI Readiness
                </h2>
                <p className="text-sm leading-relaxed text-ink-subtle">
                  Structured eligibility review, ROHINI documentation preparation, and submission
                  assistance across private insurers, TPAs, and government schemes.
                </p>
                <div className="overflow-hidden rounded-2xl border border-border">
                  <img
                    src={`${basePath}/images/nabh-consulting.jpg`}
                    alt="Hospital accreditation and insurance empanelment documentation assessment"
                    className="h-48 w-full object-cover"
                  />
                </div>
                <p className="text-xs leading-relaxed text-ink-subtle">
                  Final empanelment approvals remain the sole decision of each respective TPA,
                  insurer, or public authority.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ServiceAccordions groups={EMPANELMENT_ACCORDION_GROUPS} />
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
