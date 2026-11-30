import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DRAFT_PROJECTS } from "@/lib/site-data";

export async function generateStaticParams() {
  return DRAFT_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = DRAFT_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = DRAFT_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />
      <section className="bg-surface py-12">
        <div className="container-corporate max-w-4xl">
          <Link
            href="/projects"
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> All Projects
          </Link>
          <Card className="p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="teal">{project.category}</Badge>
              <Badge variant="gold">Provisional Draft Record</Badge>
            </div>
            <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-700">
              {project.title}
            </h1>
            <p className="mt-2 text-sm font-medium text-ink-subtle">
              Client: {project.client_name} · {project.location}
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">{project.summary}</p>
            <h2 className="mt-6 font-heading text-lg font-bold text-navy-700">Focus Scope</h2>
            <ul className="mt-3 space-y-2">
              {project.scope.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-ink">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-border bg-surface p-4 text-xs text-ink-muted">
              {project.status_note}
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
}
