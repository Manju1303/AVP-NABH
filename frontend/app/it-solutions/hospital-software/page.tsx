import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ItProjectEnquiryForm } from "@/components/forms/it-enquiry-form";

export const metadata: Metadata = {
  title: "Hospital Software (HMS, ERP & EMR)",
  description:
    "Hospital Management Systems (HMS), Hospital ERP, appointment scheduling, billing software, and EMR/EHR integrations.",
  alternates: { canonical: "/it-solutions/hospital-software" },
};

export default function HospitalSoftwarePage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "IT Solutions", href: "/it-solutions" },
          { label: "Hospital Software" },
        ]}
      />
      <section className="bg-navy-800 py-14 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            HMS · ERP · Billing · EMR
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Hospital Software, HMS &amp; ERP Solutions
          </h1>
          <p className="mt-3 text-base text-slate-200">
            Unify OPD/IPD registration, appointment queues, billing, pharmacy, diagnostic workflows,
            and NABH-aligned clinical documentation.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-navy-700">Core Software Modules</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {[
                  "OPD & IPD patient registration, bed occupancy & discharge summaries",
                  "Doctor appointment scheduling & queue display management",
                  "Hospital billing, TPA/insurance desk tracking & administration ERP",
                  "EMR/EHR templates aligned with clinical quality & audit trails",
                  "Role-based access controls, backup schedules & multi-department reporting",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
          <div className="lg:col-span-6">
            <ItProjectEnquiryForm defaultCategory="Hospital Management System (HMS)" />
          </div>
        </div>
      </section>
    </div>
  );
}
