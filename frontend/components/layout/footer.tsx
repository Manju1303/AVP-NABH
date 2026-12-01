"use client";

import React from "react";
import Link from "next/link";
import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useApp } from "@/components/providers/app-provider";

export function Footer() {
  const { settings } = useApp();

  return (
    <footer className="border-t border-border bg-white text-ink-subtle">
      <div className="container-corporate py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-deep text-white">
                <svg viewBox="0 0 36 36" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path
                    d="M18 3L6 8.5V17.5C6 25.1 11.1 31.8 18 33.5C24.9 31.8 30 25.1 30 17.5V8.5L18 3Z"
                    stroke="#E8F4F2"
                    strokeWidth="2"
                    fill="#176B68"
                  />
                  <path
                    d="M18 11V23M12 17H24"
                    stroke="#FFFFFF"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <p className="font-heading text-base font-extrabold text-brand-deep">
                  {settings.brand_name}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-wider text-brand-teal">
                  Consulting Services
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-ink-subtle">
              Your complete partner in healthcare consulting, hospital empanelment, operational
              management, HealthTech solutions, and independent specialist second opinions.
            </p>
            <a
              href="https://in.linkedin.com/in/pooranachandran-ms"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-brand-deep transition-colors hover:text-brand-teal"
            >
              <Linkedin className="h-4 w-4 text-brand-teal" />
              M. Pooranachandran on LinkedIn
            </a>
          </div>

          {/* Essential Navigation */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-brand-deep">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-brand-deep">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="transition-colors hover:text-brand-deep">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-brand-deep">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/it-solutions" className="transition-colors hover:text-brand-deep">
                  IT Solutions
                </Link>
              </li>
              <li>
                <Link href="/second-opinion" className="transition-colors hover:text-brand-deep">
                  Second Opinion
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-brand-deep">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Main Service Links */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-brand-deep">
              Core Solutions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services#nabh" className="transition-colors hover:text-brand-deep">
                  NABH &amp; Quality Consulting
                </Link>
              </li>
              <li>
                <Link href="/services#management" className="transition-colors hover:text-brand-deep">
                  Hospital Management
                </Link>
              </li>
              <li>
                <Link href="/services#empanelment" className="transition-colors hover:text-brand-deep">
                  Insurance &amp; TPA Empanelment
                </Link>
              </li>
              <li>
                <Link href="/services#marketing" className="transition-colors hover:text-brand-deep">
                  Healthcare Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services#training" className="transition-colors hover:text-brand-deep">
                  Hospital Training &amp; HR
                </Link>
              </li>
              <li>
                <Link href="/services#signage" className="transition-colors hover:text-brand-deep">
                  Signage &amp; Infrastructure
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Disclaimers */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-brand-deep">
              Contact &amp; Governance
            </h4>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                <span>{settings.office_address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-teal" />
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="font-medium text-ink transition-colors hover:text-brand-deep"
                >
                  {settings.contact_email}
                </a>
              </div>
              {settings.primary_phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-brand-teal" />
                  <a
                    href={`tel:${settings.primary_phone}`}
                    className="font-medium text-ink transition-colors hover:text-brand-deep"
                  >
                    {settings.primary_phone}
                  </a>
                </div>
              )}
            </div>

            <ul className="mt-5 space-y-1.5 border-t border-border pt-4 text-xs">
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-brand-deep">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="transition-colors hover:text-brand-deep">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/medical-disclaimer" className="transition-colors hover:text-brand-deep">
                  Medical &amp; NABH Independence Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Independence & Governance Note */}
        <div className="mt-10 rounded-xl border border-border bg-brand-warm px-5 py-4 text-xs leading-relaxed text-ink-subtle">
          <strong className="font-semibold text-ink">Governance &amp; Independence Notice:</strong>{" "}
          AVP DigiCare Consulting Services provides independent advisory, documentation, quality
          preparation, and technology support. We are not affiliated with NABH, NABL, QCI, ROHINI,
          or any TPA/government body, and final accreditation or empanelment decisions rest solely
          with the respective statutory authority. Specialist medical second opinions are educational
          and consultative only and do not replace emergency or primary clinical care.
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-ink-subtle sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {settings.business_name}. All rights reserved.
          </p>
          <p>Consulting. Empanelment. Technology. Specialist Medical Support.</p>
        </div>
      </div>
    </footer>
  );
}
