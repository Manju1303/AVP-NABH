import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EIGHT_DIVISIONS, EMPANELMENT_DIRECTORY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Our Services — Eight Business Divisions",
  description:
    "Explore AVP DigiCare's eight healthcare consulting, NABH quality, hospital management, insurance, digital marketing, IT software, training, signage, and second opinion divisions.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Our Services" }]} />

      <section className="border-b border-border bg-gradient-to-br from-teal-50/90 via-white to-sky-50/80 py-14 sm:py-16">
        <div className="container-corporate max-w-4xl">
          <Badge variant="teal">
            8 Core Divisions
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-800 sm:text-5xl">
            Comprehensive Healthcare Consulting &amp; Technology Solutions
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Structured advisory, operational implementation, healthcare IT engineering, and
            specialist clinical second-opinion support for institutions and patients.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-corporate grid gap-6 md:grid-cols-2">
          {EIGHT_DIVISIONS.map((div) => (
            <Card key={div.slug} className="flex flex-col justify-between p-7 hover:shadow-card-hover">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                  Division {div.number}
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-navy-700">{div.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{div.summary}</p>
                <ul className="mt-4 space-y-2">
                  {div.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-border">
                <Link
                  href={div.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700"
                >
                  Open {div.shortTitle} Page <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <div className="container-corporate mt-12 space-y-6">
          <Card className="p-7">
            <h2 className="font-heading text-2xl font-bold text-navy-700">
              Complete Accreditation, Empanelment &amp; Scheme Support Directory
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              End-to-end documentation, gap analysis, and coordination support across quality programmes,
              government schemes, insurers, and TPAs:
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-teal-700">
                  Accreditation &amp; Quality Programmes
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink">
                  {EMPANELMENT_DIRECTORY.accreditationServices.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-teal-700">
                  ROHINI &amp; Government Healthcare Schemes
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink">
                  {EMPANELMENT_DIRECTORY.governmentSchemesAndRegistrations.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-teal-700">
                  Insurance Companies &amp; GIPSA / GIC Panels
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {EMPANELMENT_DIRECTORY.insurersAndPanels.map((ins) => (
                    <span key={ins} className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-ink">
                      {ins}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-teal-700">
                  Third Party Administrators (TPAs)
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {EMPANELMENT_DIRECTORY.tpas.map((tpa) => (
                    <span key={tpa} className="rounded-md border border-teal-200 bg-teal-50/70 px-2.5 py-1 text-xs font-medium text-teal-800">
                      {tpa}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
