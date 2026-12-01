import Link from "next/link";
import { ArrowRight, Check, ShieldAlert } from "lucide-react";
import { ServiceDivision } from "@/types";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { MotionReveal } from "@/components/ui/motion-primitives";

export function DivisionTemplate({
  division,
  children,
}: {
  division: ServiceDivision;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Services", href: "/services" },
          { label: division.shortTitle },
        ]}
      />

      <PageHeader
        kicker={`Service ${division.number} · ${division.category}`}
        title={division.headline || division.title}
        description={division.summary}
      >
        <Link
          href="#service-enquiry"
          className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
        >
          Request Consultation <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-navy-700 transition hover:border-teal-500"
        >
          All Service Divisions
        </Link>
      </PageHeader>

      <section className="bg-surface py-14 lg:py-20">
        <div className="container-corporate grid gap-10 lg:grid-cols-12">
          <MotionReveal className="space-y-8 lg:col-span-7">
            <div className="rounded-2xl border border-border bg-white p-7 shadow-card">
              <h2 className="font-heading text-2xl font-bold text-navy-700">
                Scope of Services
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {division.offerings.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {children}

            {division.disclaimer && (
              <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <p>{division.disclaimer}</p>
              </div>
            )}
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-5">
            <div id="service-enquiry">
              <EnquiryForm
                defaultService={division.title}
                sourcePage={division.href}
                title={`Enquire: ${division.shortTitle}`}
                subtitle="Provide your facility details and our team will respond promptly."
              />
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
