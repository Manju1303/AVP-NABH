import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { ServiceAccordions } from "@/components/sections/service-accordions";
import {
  MotionReveal,
  StaggerGrid,
  StaggerItem,
  TiltCard3D,
} from "@/components/ui/motion-primitives";
import { EMPANELMENT_GROUPS, NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services — Consulting, Empanelment, Support & Technology",
  description:
    "Explore AVP DigiCare's nine healthcare consulting, empanelment, hospital management, support, IT solutions, digital marketing, training, signage, and second opinion divisions.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div>
      <Breadcrumbs items={[{ label: "Services" }]} />

      <PageHeader
        kicker="Complete Healthcare Solutions"
        title="Our Nine Service Divisions"
        description="Structured hospital consulting, insurance empanelment, operational support, healthcare technology, and specialist second-opinion services."
      >
        <Link
          href="/contact#consultation"
          className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Talk to Our Team <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHeader>

      <section className="bg-surface py-16">
        <div className="container-corporate space-y-12">
          <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NINE_SERVICES.map((svc) => (
              <StaggerItem key={svc.slug}>
                <TiltCard3D className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-card transition-shadow hover:border-teal-300 hover:shadow-card-hover">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-teal-600">
                      <span>{svc.category}</span>
                      <span className="text-ink-subtle">{svc.number}</span>
                    </div>
                    <h2 className="mt-3 font-heading text-xl font-bold text-navy-700">{svc.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{svc.summary}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-ink">
                      {svc.offerings.slice(0, 5).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                    <Link
                      href={svc.href}
                      className="inline-flex items-center gap-1.5 font-semibold text-teal-600 hover:text-teal-700"
                    >
                      Explore Service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link href="/contact#consultation" className="text-xs font-medium text-ink-subtle hover:text-navy-700">
                      Enquire
                    </Link>
                  </div>
                </TiltCard3D>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Detailed Empanelment & Insurance Accordions */}
          <MotionReveal>
            <div className="grid items-start gap-10 rounded-2xl border border-border bg-white p-7 shadow-card lg:grid-cols-12 lg:p-10">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Service 02 Directory
              </p>
              <h2 className="font-heading text-2xl font-bold text-navy-700 sm:text-3xl">
                Hospital Empanelment &amp; Insurance Categories
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                Browse our organised TPA, insurer, government scheme, and ROHINI documentation
                services using the expandable panels.
              </p>
              <div className="overflow-hidden rounded-xl border border-border">
                <img
                  src={`${basePath}/images/nabh-consulting.jpg`}
                  alt="Hospital empanelment and accreditation documentation team"
                  className="h-48 w-full object-cover"
                />
              </div>
              <Link
                href="/insurance-empanelment"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
              >
                Open Empanelment &amp; Insurance Page <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <ServiceAccordions groups={EMPANELMENT_GROUPS} />
            </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
