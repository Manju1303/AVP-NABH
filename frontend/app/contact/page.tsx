"use client";

import React from "react";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { useApp } from "@/components/providers/app-provider";
import { MotionReveal } from "@/components/ui/motion-primitives";
import { buildWhatsAppUrl } from "@/lib/utils";

export default function ContactPage() {
  const { settings } = useApp();
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    "Hello AVP DigiCare Consulting Services, I would like to discuss healthcare consulting, empanelment, or technology solutions."
  );

  return (
    <div className="bg-brand-warm text-ink">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <PageHeader
        kicker="Contact & Consultation"
        title="Let's Build Better Healthcare Together."
        description="Speak with AVP DigiCare regarding hospital accreditation, TPA & insurance empanelment, hospital operations, HealthTech software, or specialist second opinions."
      />

      <section id="enquiry" className="scroll-mt-24 py-16">
        <div className="container-corporate grid gap-10 lg:grid-cols-12">
          <MotionReveal className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-3xl border border-border bg-white p-7 shadow-card">
              <h2 className="font-heading text-xl font-bold text-ink">
                Office &amp; Direct Channels
              </h2>

              <div className="flex items-start gap-3 text-sm text-ink-subtle">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-ink-subtle">{settings.office_address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-ink-subtle">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="mt-0.5 block font-semibold text-brand-deep hover:text-brand-teal"
                  >
                    {settings.contact_email}
                  </a>
                </div>
              </div>

              {settings.primary_phone && (
                <div className="flex items-start gap-3 text-sm text-ink-subtle">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
                      Telephone
                    </p>
                    <a
                      href={`tel:${settings.primary_phone}`}
                      className="mt-0.5 block font-semibold text-brand-deep hover:text-brand-teal"
                    >
                      {settings.primary_phone}
                    </a>
                  </div>
                </div>
              )}

              {waUrl && (
                <div className="pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-teal"
                  >
                    <MessageSquare className="h-4 w-4" />
                    WhatsApp Consultation Desk
                  </a>
                </div>
              )}
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-7">
            <EnquiryForm
              sourcePage="/contact"
              title="Book a Consultation"
              subtitle="Fields marked * are required."
            />
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
