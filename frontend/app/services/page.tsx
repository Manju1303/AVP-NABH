import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EIGHT_DIVISIONS } from "@/lib/site-data";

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

      <section className="bg-navy-800 py-16 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            8 Core Divisions
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-5xl">
            Comprehensive Healthcare Consulting &amp; Technology Solutions
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-200">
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
      </section>
    </div>
  );
}
