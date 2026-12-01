"use client";

import React from "react";
import Link from "next/link";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";

export function Footer() {
  const { settings } = useApp();

  return (
    <footer className="border-t border-border bg-white text-ink-muted">
      <div className="container-corporate py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-700 text-white">
                <svg viewBox="0 0 36 36" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path
                    d="M18 3L6 8.5V17.5C6 25.1 11.1 31.8 18 33.5C24.9 31.8 30 25.1 30 17.5V8.5L18 3Z"
                    stroke="#D5AD67"
                    strokeWidth="2.2"
                    fill="#102B46"
                  />
                  <path d="M18 11V23M12 17H24" stroke="#168C9A" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="font-heading text-base font-bold text-navy-700">{settings.brand_name}</p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-teal-600">
                  Consulting Services
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">
              Complete healthcare consulting, hospital empanelment, operational support, healthcare
              technology, and specialist second-opinion coordination.
            </p>
            <a
              href="https://in.linkedin.com/in/pooranachandran-ms"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-navy-700 hover:text-teal-600"
            >
              <Linkedin className="h-4 w-4 text-teal-600" />
              Managing Director on LinkedIn
            </a>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-700">
              Quick Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-teal-600">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-teal-600">About Us</Link></li>
              <li><Link href="/services" className="hover:text-teal-600">Services Overview</Link></li>
              <li><Link href="/second-opinion" className="hover:text-teal-600">Second Opinion</Link></li>
              <li><Link href="/projects" className="hover:text-teal-600">Projects</Link></li>
              <li><Link href="/contact" className="hover:text-teal-600">Contact Us</Link></li>
            </ul>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-700">
              Service Divisions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/nabh-accreditation" className="hover:text-teal-600">Accreditation &amp; Quality</Link></li>
              <li><Link href="/insurance-empanelment" className="hover:text-teal-600">Empanelment &amp; Insurance</Link></li>
              <li><Link href="/hospital-management" className="hover:text-teal-600">Hospital Management</Link></li>
              <li><Link href="/hospital-support" className="hover:text-teal-600">Integrated Hospital Support</Link></li>
              <li><Link href="/it-solutions" className="hover:text-teal-600">IT Solutions &amp; HealthTech</Link></li>
              <li><Link href="/healthcare-digital-marketing" className="hover:text-teal-600">Digital Marketing</Link></li>
              <li><Link href="/hospital-training-hr" className="hover:text-teal-600">Hospital Training &amp; HR</Link></li>
              <li><Link href="/hospital-signage" className="hover:text-teal-600">Signage &amp; Infrastructure</Link></li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy-700">
              Contact &amp; Governance
            </h4>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>{settings.office_address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-teal-600" />
                <a href={`mailto:${settings.contact_email}`} className="text-navy-700 hover:text-teal-600">
                  {settings.contact_email}
                </a>
              </div>
              {settings.primary_phone ? (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-teal-600" />
                  <a href={`tel:${settings.primary_phone}`} className="text-navy-700 hover:text-teal-600">
                    {settings.primary_phone}
                  </a>
                </div>
              ) : (
                <p className="text-xs text-ink-subtle">
                  Telephone confirmation pending owner verification.
                </p>
              )}
            </div>

            <ul className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs">
              <li><Link href="/privacy-policy" className="hover:text-teal-600">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-teal-600">Terms and Conditions</Link></li>
              <li><Link href="/medical-disclaimer" className="hover:text-teal-600">Medical Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} {settings.business_name}. All rights reserved.</p>
          <p>Consulting. Empanelment. Technology. Specialist Medical Support.</p>
        </div>
      </div>
    </footer>
  );
}
