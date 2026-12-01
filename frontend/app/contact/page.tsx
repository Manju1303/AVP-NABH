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
    <div>
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <PageHeader
        kicker="Connect With AVP DigiCare"
        title="Contact Us & Consultation Enquiry"
        description="Speak with our team regarding hospital accreditation, insurance empanelment, management consulting, hospital support, IT solutions, or specialist second opinions."
      />

      <section id="consultation" className="bg-surface py-16">
        <div className="container-corporate grid gap-10 lg:grid-cols-12">
          <MotionReveal className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-white p-7 shadow-card space-y-5">
              <h2 className="font-heading text-xl font-bold text-navy-700">
                Office &amp; Direct Channels
              </h2>

              <div className="flex items-start gap-3 text-sm text-ink-muted">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                <div>
                  <p className="font-semibold text-navy-700">Office Location</p>
                  <p>{settings.office_address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-ink-muted">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                <div>
                  <p className="font-semibold text-navy-700">Business Email</p>
                  <a href={`mailto:${settings.contact_email}`} className="text-teal-600 hover:underline">
                    {settings.contact_email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-ink-muted">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                <div>
                  <p className="font-semibold text-navy-700">Business Telephone</p>
                  {settings.primary_phone ? (
                    <a href={`tel:${settings.primary_phone}`} className="text-navy-700 hover:text-teal-600">
                      {settings.primary_phone}
                    </a>
                  ) : (
                    <p className="text-xs text-ink-subtle">
                      Pending owner verification — configure via NEXT_PUBLIC_API_URL settings.
                    </p>
                  )}
                </div>
              </div>

              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#128C7E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0E7266]"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              )}
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-7">
            <EnquiryForm
              sourcePage="/contact"
              title="Consultation & Service Enquiry Form"
              subtitle="Fields marked * are required."
            />
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}
