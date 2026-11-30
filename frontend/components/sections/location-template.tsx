import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldAlert } from "lucide-react";
import { LOCATION_PAGES, LocationPageConfig } from "@/lib/site-data";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function LocationTemplate({ config }: { config: LocationPageConfig }) {
  const otherLocations = Object.values(LOCATION_PAGES).filter(
    (loc) => loc.slug !== config.slug
  );

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "NABH Accreditation", href: "/nabh-accreditation" },
          { label: config.city },
        ]}
      />

      <section className="border-b border-border bg-gradient-to-br from-teal-50/90 via-white to-sky-50/80 py-14 sm:py-16">
        <div className="container-corporate max-w-4xl">
          <Badge variant="teal">
            <MapPin className="h-3.5 w-3.5" />
            {config.region}
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-800 sm:text-4xl lg:text-5xl">
            {config.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {config.heroSummary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/nabh-readiness-assessment"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
            >
              Start NABH Readiness Self-Assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-navy-700 shadow-sm hover:border-teal-500 hover:text-teal-700"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Card className="p-7">
              <h2 className="font-heading text-2xl font-bold text-navy-700">
                Healthcare Quality Landscape in {config.city}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{config.localContext}</p>
            </Card>

            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-navy-700">
                Regional Consulting Focus Areas
              </h2>
              <ul className="mt-4 space-y-3">
                {config.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-navy-700">
                Healthcare Facilities Supported in {config.city}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {config.hospitalTypes.map((type) => (
                  <div
                    key={type}
                    className="rounded-xl border border-border bg-surface p-3.5 text-sm font-medium text-navy-700"
                  >
                    {type}
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <p>
                AVP DigiCare Consulting Services is an independent consulting provider. We do not
                represent NABH and do not guarantee accreditation outcomes.
              </p>
            </div>

            <Card className="p-6">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-navy-700">
                Other Tamil Nadu Locations
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {otherLocations.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/${loc.slug}`}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-navy-700 hover:border-teal-500 hover:text-teal-600"
                  >
                    {loc.city}
                  </Link>
                ))}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-5">
            <EnquiryForm
              mode="lead"
              defaultService="NABH Accreditation & Quality Consulting"
              sourcePage={`/${config.slug}`}
              title={`Request ${config.city} Advisory`}
              subtitle={`Connect with our team for hospital quality or HealthTech support in ${config.city}.`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
