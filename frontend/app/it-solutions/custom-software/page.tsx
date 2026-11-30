import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ItProjectEnquiryForm } from "@/components/forms/it-enquiry-form";

export const metadata: Metadata = {
  title: "Custom Healthcare Web & Mobile Software",
  description:
    "Custom web applications, patient & doctor mobile apps, telemedicine platform integration, and secure cloud infrastructure for healthcare providers.",
  alternates: { canonical: "/it-solutions/custom-software" },
};

export default function CustomSoftwarePage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "IT Solutions", href: "/it-solutions" },
          { label: "Custom Software" },
        ]}
      />
      <section className="border-b border-border bg-gradient-to-br from-teal-50/90 via-white to-sky-50/80 py-14">
        <div className="container-corporate max-w-4xl">
          <Badge variant="teal">
            Web · Mobile · Telemedicine · Cloud
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-800 sm:text-4xl">
            Custom Healthcare Web &amp; Mobile Application Development
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            Purpose-built patient portals, specialist consultation apps, hospital API integrations,
            and resilient cloud deployments.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-navy-700">Engineering Capabilities</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {[
                  "Patient appointment portals & encrypted report access",
                  "Cross-platform mobile applications for hospital staff and patients",
                  "Telemedicine video & scheduling integration with consent safeguards",
                  "Cloud architecture, database backups, hospital networking & IT support",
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
            <ItProjectEnquiryForm defaultCategory="Custom Web / Mobile Application" />
          </div>
        </div>
      </section>
    </div>
  );
}
