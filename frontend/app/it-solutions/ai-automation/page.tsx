import type { Metadata } from "next";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ItProjectEnquiryForm } from "@/components/forms/it-enquiry-form";

export const metadata: Metadata = {
  title: "AI & Healthcare Workflow Automation",
  description:
    "AI-powered administrative healthcare automation, appointment assistant chatbots, and clinical operations analytics dashboards.",
  alternates: { canonical: "/it-solutions/ai-automation" },
};

export default function AiAutomationPage() {
  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "IT Solutions", href: "/it-solutions" },
          { label: "AI & Automation" },
        ]}
      />
      <section className="bg-navy-800 py-14 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            Analytics · Administrative AI · Automation
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            AI-Powered Healthcare Automation &amp; Data Analytics
          </h1>
          <p className="mt-3 text-base text-slate-200">
            Automate front-desk scheduling, operational reporting, and quality dashboards while
            keeping clinical judgement strictly human-led.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-navy-700">Responsible Automation Scope</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {[
                  "Administrative appointment & FAQ assistants for hospital reception desks",
                  "Hospital operations, bed occupancy & revenue cycle analytics dashboards",
                  "Automated NABH quality-indicator aggregation and reminder workflows",
                  "Document classification & routing for insurance desk teams",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-xs leading-relaxed text-amber-950">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <p>
                <strong>Clinical AI Boundary:</strong> AVP DigiCare never uses or presents
                AI-generated content as a doctor&apos;s diagnosis or medical opinion. Automation is
                designed strictly for administrative, operational, and non-diagnostic support.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ItProjectEnquiryForm defaultCategory="AI Chatbot & Workflow Automation" />
          </div>
        </div>
      </section>
    </div>
  );
}
