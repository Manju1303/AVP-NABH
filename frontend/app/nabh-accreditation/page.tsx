import type { Metadata } from "next";
import Link from "next/link";
import { DivisionTemplate } from "@/components/sections/division-template";
import { Card } from "@/components/ui/card";
import { EIGHT_DIVISIONS, LOCATION_PAGES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "NABH Accreditation & Quality Consulting",
  description:
    "Independent NABH accreditation readiness guidance, gap assessment, SOP manuals, internal audits, and staff training for hospitals and clinics.",
  alternates: { canonical: "/nabh-accreditation" },
};

export default function NabhAccreditationPage() {
  const division = EIGHT_DIVISIONS[0];
  return (
    <DivisionTemplate
      division={division}
      extraCta={{ label: "Start NABH Self-Assessment", href: "/nabh-readiness-assessment" }}
    >
      <Card className="p-7">
        <h3 className="font-heading text-xl font-bold text-navy-700">
          Regional NABH Advisory Locations
        </h3>
        <p className="mt-2 text-sm text-ink-muted">
          Explore location-specific NABH readiness guidance across Tamil Nadu:
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.values(LOCATION_PAGES).map((loc) => (
            <Link
              key={loc.slug}
              href={`/${loc.slug}`}
              className="rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-navy-700 hover:border-teal-500 hover:text-teal-600"
            >
              NABH Consultant — {loc.city}
            </Link>
          ))}
        </div>
      </Card>
    </DivisionTemplate>
  );
}
