import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import {
  MotionReveal,
  StaggerGrid,
  StaggerItem,
  TiltCard3D,
} from "@/components/ui/motion-primitives";
import { ENGAGEMENT_SCOPES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Projects & Advisory Scopes",
  description:
    "Representative hospital consulting, accreditation readiness, empanelment, and healthcare technology engagement areas delivered by AVP DigiCare.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Projects" }]} />

      <PageHeader
        kicker="Project Portfolio"
        title="Healthcare Consulting & Technology Engagements"
        description="Representative engagement scopes across hospital quality, insurance empanelment, operational management, and digital modernisation."
      />

      <section className="bg-surface py-16">
        <div className="container-corporate space-y-10">
          <StaggerGrid className="grid gap-6 md:grid-cols-3">
            {ENGAGEMENT_SCOPES.map((proj) => (
              <StaggerItem key={proj.title}>
                <TiltCard3D className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-7 shadow-card transition-shadow hover:border-teal-300 hover:shadow-card-hover">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                      {proj.category}
                    </p>
                    <h2 className="mt-2 font-heading text-xl font-bold text-navy-700">
                      {proj.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">{proj.description}</p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm text-ink">
                    {proj.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard3D>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <MotionReveal>
            <div className="rounded-2xl border border-border bg-white p-7 text-sm leading-relaxed text-ink-muted shadow-card">
              <h3 className="font-heading text-lg font-bold text-navy-700">
                Client Confidentiality &amp; Case Study Publication Policy
              </h3>
              <p className="mt-2">
                AVP DigiCare respects hospital confidentiality and publishes named client case
                studies, hospital logos, or clinical performance metrics only with explicit written
                client permission. To request relevant experience summaries during a formal
                consulting discussion, please contact our team.
              </p>
              <div className="mt-5">
                <Link
                  href="/contact#consultation"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Discuss Your Project <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
