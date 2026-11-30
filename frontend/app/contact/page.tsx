"use client";

import React from "react";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { useApp } from "@/components/providers/app-provider";
import { buildWhatsAppUrl } from "@/lib/utils";

export default function ContactPage() {
  const { settings } = useApp();
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    "Hello AVP DigiCare Consulting Services, I would like to connect regarding hospital consulting / IT solutions."
  );

  return (
    <div>
      <Breadcrumbs items={[{ label: "Contact Us" }]} />
      <section className="bg-navy-800 py-14 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            Get in Touch
          </Badge>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Contact AVP DigiCare Consulting Services
          </h1>
          <p className="mt-3 text-sm text-slate-200 sm:text-base">
            Reach our healthcare consulting, NABH advisory, or technology engineering teams.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Card className="p-6 space-y-4">
              <h2 className="font-heading text-xl font-bold text-navy-700">Office &amp; Contact Channels</h2>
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
                  <p className="font-semibold text-navy-700">Email</p>
                  <a href={`mailto:${settings.contact_email}`} className="text-teal-600 hover:underline">
                    {settings.contact_email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-ink-muted">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                <div>
                  <p className="font-semibold text-navy-700">Telephone</p>
                  {settings.primary_phone ? (
                    <p>{settings.primary_phone}</p>
                  ) : (
                    <p className="text-xs text-ink-subtle">
                      Pending verification — configurable via Admin Business Settings.
                    </p>
                  )}
                </div>
              </div>
              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#128C7E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0E7266]"
                >
                  <MessageSquare className="h-4 w-4" />
                  Message on WhatsApp
                </a>
              )}
            </Card>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              mode="lead"
              sourcePage="/contact"
              title="Send an Enquiry"
              subtitle="All enquiries are stored in PostgreSQL and routed to the appropriate division."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
