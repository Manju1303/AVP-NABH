import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cloud, Cpu, Database, Smartphone } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ItProjectEnquiryForm } from "@/components/forms/it-enquiry-form";
import { EIGHT_DIVISIONS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "IT Solutions & Healthcare Technology",
  description:
    "Hospital Management Systems (HMS), Hospital ERP, EMR/EHR integrations, custom web & mobile apps, AI healthcare automation, analytics dashboards, and cloud infrastructure.",
  alternates: { canonical: "/it-solutions" },
};

export default function ItSolutionsPage() {
  const division = EIGHT_DIVISIONS[4];
  return (
    <div>
      <Breadcrumbs items={[{ label: "IT Solutions" }]} />

      <section className="border-b border-border bg-gradient-to-br from-teal-50/90 via-white to-sky-50/80 py-14 sm:py-16">
        <div className="container-corporate max-w-4xl">
          <Badge variant="teal">
            Division 05 · Healthcare Technology
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-800 sm:text-5xl">
            {division.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {division.summary}
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Database,
                title: "Hospital Software (HMS & ERP)",
                desc: "OPD/IPD management, appointment scheduling, billing, pharmacy, inventory, and EMR/EHR integrations.",
                href: "/it-solutions/hospital-software",
              },
              {
                icon: Smartphone,
                title: "Custom Web & Mobile Apps",
                desc: "Custom patient portals, doctor scheduling apps, telemedicine modules, and API integrations.",
                href: "/it-solutions/custom-software",
              },
              {
                icon: Cpu,
                title: "AI & Workflow Automation",
                desc: "Ethical administrative chatbots, operational analytics dashboards, and automated document routing.",
                href: "/it-solutions/ai-automation",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="flex flex-col justify-between p-6 hover:shadow-card-hover">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-heading text-xl font-bold text-navy-700">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                  </div>
                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:text-teal-700"
                  >
                    Explore Solution <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <Card className="p-7">
                <h2 className="font-heading text-2xl font-bold text-navy-700">
                  Full Technology Stack Capabilities
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink">
                  {[
                    "Hospital Management Systems (HMS) & Hospital ERP solutions",
                    "Appointment management systems, billing & administration software",
                    "EMR/EHR integrations & telemedicine platform integration",
                    "Custom web & mobile application development",
                    "AI-powered administrative automation, chatbots & data analytics dashboards",
                    "Cloud infrastructure, hospital networking & IT support",
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-7">
                <div className="flex items-center gap-2.5 text-navy-700">
                  <Cloud className="h-5 w-5 text-teal-600" />
                  <h3 className="font-heading text-lg font-bold">Security &amp; Compliance Engineering</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  All healthcare applications built by AVP DigiCare follow role-based access control,
                  encryption in transit and at rest, audit logging, private medical file storage,
                  and DPDP-aligned consent workflows.
                </p>
              </Card>
            </div>

            <div className="lg:col-span-6">
              <ItProjectEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
