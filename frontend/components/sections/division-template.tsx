import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { DivisionItem } from "@/types";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function DivisionTemplate({
  division,
  extraCta,
  children,
}: {
  division: DivisionItem;
  extraCta?: { label: string; href: string };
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

      {/* Hero */}
      <section className="border-b border-border bg-gradient-to-br from-teal-50/90 via-white to-sky-50/80 py-14 sm:py-16">
        <div className="container-corporate">
          <div className="max-w-3xl">
            <Badge variant="teal">
              Division {division.number} · AVP DigiCare
            </Badge>
            <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-800 sm:text-4xl lg:text-5xl">
              {division.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {division.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
              >
                Book Division Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              {extraCta && (
                <Link
                  href={extraCta.href}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-navy-700 shadow-sm hover:border-teal-500 hover:text-teal-700"
                >
                  {extraCta.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities & Deliverables */}
      <section className="bg-surface py-14">
        <div className="container-corporate grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Card className="p-7">
              <h2 className="font-heading text-2xl font-bold text-navy-700">
                Core Scope &amp; Advisory Capabilities
              </h2>
              <ul className="mt-5 space-y-3">
                {division.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-7">
              <h2 className="font-heading text-2xl font-bold text-navy-700">
                Key Deliverables
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {division.deliverables.map((del) => (
                  <div
                    key={del}
                    className="rounded-xl border border-border bg-surface p-4 text-sm font-medium text-navy-700"
                  >
                    {del}
                  </div>
                ))}
              </div>
            </Card>

            {children}

            {division.disclaimer && (
              <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <p>{division.disclaimer}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <EnquiryForm
              mode="lead"
              defaultService={division.title}
              sourcePage={division.href}
              title={`Enquire: ${division.shortTitle}`}
              subtitle="Submit your facility details and requirements for a structured consultation."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
