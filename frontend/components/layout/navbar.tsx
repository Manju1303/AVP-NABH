"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";

const SERVICE_GROUPS = [
  {
    heading: "Healthcare Consulting",
    items: [
      { label: "Accreditation & Quality", href: "/nabh-accreditation" },
      { label: "Hospital Empanelment & Insurance", href: "/insurance-empanelment" },
      { label: "Hospital Management", href: "/hospital-management" },
    ],
  },
  {
    heading: "Hospital Support",
    items: [
      { label: "Integrated Hospital Support", href: "/hospital-support" },
      { label: "Training & HR", href: "/hospital-training-hr" },
      { label: "Signage & Infrastructure", href: "/hospital-signage" },
    ],
  },
  {
    heading: "Technology & Growth",
    items: [
      { label: "IT Solutions", href: "/it-solutions" },
      { label: "Healthcare Digital Marketing", href: "/healthcare-digital-marketing" },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const { settings } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const linkClass = (active: boolean) =>
    cn(
      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
      active ? "text-teal-600" : "text-ink hover:text-navy-700"
    );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="container-corporate flex h-20 items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 focus:outline-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-700 text-white">
            <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
              <path
                d="M18 3L6 8.5V17.5C6 25.1 11.1 31.8 18 33.5C24.9 31.8 30 25.1 30 17.5V8.5L18 3Z"
                stroke="#D5AD67"
                strokeWidth="2.2"
                fill="#102B46"
              />
              <path d="M18 11V23M12 17H24" stroke="#168C9A" strokeWidth="2.8" strokeLinecap="round" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-lg font-bold tracking-tight text-navy-700">
              {settings.brand_name}
            </span>
            <span className="block text-[11px] font-medium tracking-wider text-ink-subtle uppercase">
              Consulting Services
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <Link href="/" className={linkClass(pathname === "/")}>
            Home
          </Link>
          <Link href="/about-us" className={linkClass(pathname === "/about-us")}>
            About Us
          </Link>

          {/* Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              className={cn(
                "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                pathname.startsWith("/services") ||
                  pathname.startsWith("/nabh") ||
                  pathname.startsWith("/insurance") ||
                  pathname.startsWith("/hospital") ||
                  pathname.startsWith("/it-solutions") ||
                  pathname.startsWith("/healthcare-digital-marketing")
                  ? "text-teal-600"
                  : "text-ink hover:text-navy-700"
              )}
            >
              Services <ChevronDown className="h-4 w-4 text-ink-subtle" />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 rounded-xl border border-border bg-white p-6 shadow-card-hover">
                <div className="grid grid-cols-3 gap-6">
                  {SERVICE_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <p className="border-b border-border pb-2 font-heading text-xs font-bold uppercase tracking-wider text-navy-700">
                        {group.heading}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setServicesOpen(false)}
                              className="block text-sm text-ink-muted transition-colors hover:text-teal-600"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs text-ink-subtle">
                    Explore all nine healthcare consulting, support, and technology divisions
                  </span>
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-teal-700"
                  >
                    All Services <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/second-opinion" className={linkClass(pathname === "/second-opinion")}>
            Second Opinion
          </Link>
          <Link href="/projects" className={linkClass(pathname === "/projects")}>
            Projects
          </Link>
          <Link href="/contact" className={linkClass(pathname === "/contact")}>
            Contact Us
          </Link>
        </nav>

        {/* Primary Header CTA */}
        <div className="hidden lg:flex">
          <Link
            href="/contact#consultation"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            Get Consultation
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-navy-700 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-white px-4 py-5 lg:hidden">
          <div className="space-y-1">
            <Link href="/" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-navy-700">
              Home
            </Link>
            <Link href="/about-us" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-navy-700">
              About Us
            </Link>
            <Link href="/services" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-teal-600">
              All Services
            </Link>

            {SERVICE_GROUPS.map((group) => (
              <div key={group.heading} className="pt-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-subtle">
                  {group.heading}
                </p>
                <div className="mt-1 space-y-1 pl-2">
                  {group.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-sm text-ink-muted"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <Link href="/second-opinion" onClick={() => setMobileOpen(false)} className="block pt-3 py-2 text-sm font-semibold text-navy-700">
              Second Opinion
            </Link>
            <Link href="/projects" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-navy-700">
              Projects
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="block py-2 text-sm font-semibold text-navy-700">
              Contact Us
            </Link>

            <div className="pt-4">
              <Link
                href="/contact#consultation"
                onClick={() => setMobileOpen(false)}
                className="block w-full rounded-lg bg-navy-700 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Get Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
