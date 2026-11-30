"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, MessageSquare, ShieldAlert } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";
import { buildWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const { settings } = useApp();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    "Hello AVP DigiCare Consulting Services, I would like to enquire about your healthcare consulting / technology services."
  );

  return (
    <footer className="border-t border-border bg-white text-ink-muted">
      <div className="container-corporate py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="font-heading text-lg font-bold text-navy-800">
                {settings.business_name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-teal-600">
                {settings.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">
              Independent healthcare consulting, NABH quality readiness advisory, hospital operations,
              custom healthcare IT solutions, and specialist medical consultation support.
            </p>
            <div className="space-y-2 text-sm text-ink-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{settings.office_address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-teal-600" />
                <a href={`mailto:${settings.contact_email}`} className="font-medium text-navy-700 hover:text-teal-600">
                  {settings.contact_email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-600" />
                {settings.primary_phone ? (
                  <a href={`tel:${settings.primary_phone}`} className="font-medium text-navy-700 hover:text-teal-600">
                    {settings.primary_phone}
                  </a>
                ) : (
                  <span className="text-xs text-ink-subtle">
                    Contact number pending verification (configurable in Admin Settings)
                  </span>
                )}
              </div>
              {waHref && (
                <div className="pt-1">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    WhatsApp Consultation Desk
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Divisions */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-800">
              Consulting &amp; Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/nabh-accreditation" className="hover:text-teal-600">NABH Accreditation &amp; Quality</Link></li>
              <li><Link href="/hospital-management" className="hover:text-teal-600">Hospital Management</Link></li>
              <li><Link href="/insurance-empanelment" className="hover:text-teal-600">Insurance, TPA &amp; Empanelment</Link></li>
              <li><Link href="/healthcare-digital-marketing" className="hover:text-teal-600">Healthcare Digital Marketing</Link></li>
              <li><Link href="/it-solutions" className="hover:text-teal-600">IT Solutions &amp; HMS</Link></li>
              <li><Link href="/second-opinion" className="hover:text-teal-600">Second Opinion Network</Link></li>
              <li><Link href="/hospital-training-hr" className="hover:text-teal-600">Hospital Training &amp; HR</Link></li>
              <li><Link href="/hospital-signage" className="hover:text-teal-600">Hospital Signage &amp; Infrastructure</Link></li>
            </ul>
          </div>

          {/* Platforms & Locations */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-800">
              Tools &amp; Regional Advisory
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/nabh-readiness-assessment" className="font-medium text-teal-700 hover:text-teal-600">NABH Readiness Assessment</Link></li>
              <li><Link href="/doctors" className="hover:text-teal-600">Find a Specialist</Link></li>
              <li><Link href="/book-consultation" className="hover:text-teal-600">Book a Consultation</Link></li>
              <li><Link href="/nabh-consultant-chennai" className="hover:text-teal-600">NABH Consultant Chennai</Link></li>
              <li><Link href="/nabh-consultant-erode" className="hover:text-teal-600">NABH Consultant Erode</Link></li>
              <li><Link href="/nabh-consultant-coimbatore" className="hover:text-teal-600">NABH Consultant Coimbatore</Link></li>
              <li><Link href="/nabh-consultant-salem" className="hover:text-teal-600">NABH Consultant Salem</Link></li>
              <li><Link href="/nabh-consultant-namakkal" className="hover:text-teal-600">NABH Consultant Namakkal</Link></li>
              <li><Link href="/nabh-consultant-tamil-nadu" className="hover:text-teal-600">NABH Consultant Tamil Nadu</Link></li>
            </ul>
          </div>

          {/* Governance & Legal */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-800">
              Governance &amp; Legal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about-us" className="hover:text-teal-600">About Leadership</Link></li>
              <li><Link href="/projects" className="hover:text-teal-600">Projects &amp; Case Studies</Link></li>
              <li><Link href="/clients" className="hover:text-teal-600">Client Portfolio</Link></li>
              <li><Link href="/blog" className="hover:text-teal-600">Healthcare Insights Blog</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-teal-600">Privacy Policy (DPDP)</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-teal-600">Terms &amp; Conditions</Link></li>
              <li><Link href="/medical-disclaimer" className="hover:text-teal-600">Medical &amp; NABH Disclaimer</Link></li>
              <li><Link href="/admin" className="hover:text-teal-600">Admin Console</Link></li>
            </ul>
          </div>
        </div>

        {/* Compliance Banner */}
        <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              <strong>Regulatory &amp; Clinical Notice:</strong> AVP DigiCare Consulting Services provides
              independent quality consulting and is not officially affiliated with NABH; readiness assessments are
              preliminary self-assessments only. Medical second opinions are provided strictly by qualified, verified
              medical practitioners and are not for medical emergencies. AI tools are never presented as a doctor&apos;s
              clinical opinion.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} {settings.business_name}. All rights reserved.</p>
          <p>Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
