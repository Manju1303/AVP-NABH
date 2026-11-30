import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DRAFT_PROJECTS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Provisional portfolio references of hospital consulting, NABH readiness, digital strategy, and workforce training engagements.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Projects" }]} />
      <section className="bg-navy-800 py-14 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            Provisional Engagement Portfolio
          </Badge>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Projects &amp; Hospital References
          </h1>
          <p className="mt-3 text-sm text-slate-200 sm:text-base">
            Draft engagement summaries from AVP DigiCare&apos;s consulting profile, maintained in the
            CMS and subject to client permission and approval.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate grid gap-6 md:grid-cols-2">
          {DRAFT_PROJECTS.map((p) => (
            <Card key={p.slug} className="flex flex-col justify-between p-7 hover:shadow-card-hover">
              <div>
                <div className="flex items-center justify-between">
                  <Badge variant="teal">{p.category}</Badge>
                  <span className="text-xs font-medium text-ink-subtle">{p.location}</span>
                </div>
                <h2 className="mt-3 font-heading text-xl font-bold text-navy-700">{p.title}</h2>
                <p className="mt-2 text-sm text-ink-muted">{p.summary}</p>
                <p className="mt-3 text-xs italic text-ink-subtle">{p.status_note}</p>
              </div>
              <div className="mt-5 border-t border-border pt-4">
                <Link
                  href={`/projects/${p.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:underline"
                >
                  Open Project Reference <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
