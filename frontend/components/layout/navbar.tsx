"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ShieldCheck,
  Building2,
  FileCheck2,
  Megaphone,
  Cpu,
  Stethoscope,
  GraduationCap,
  Signpost,
  CalendarCheck,
  UserCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";

const SERVICE_LINKS = [
  { label: "All 8 Divisions", href: "/services", icon: ShieldCheck },
  { label: "NABH Accreditation & Quality", href: "/nabh-accreditation", icon: ShieldCheck },
  { label: "Hospital Management", href: "/hospital-management", icon: Building2 },
  { label: "Insurance & Empanelment", href: "/insurance-empanelment", icon: FileCheck2 },
  { label: "Healthcare Digital Marketing", href: "/healthcare-digital-marketing", icon: Megaphone },
  { label: "Second Opinion Network", href: "/second-opinion", icon: Stethoscope },
  { label: "Hospital Training & HR", href: "/hospital-training-hr", icon: GraduationCap },
  { label: "Hospital Signage & Infrastructure", href: "/hospital-signage", icon: Signpost },
];

const IT_LINKS = [
  { label: "IT Solutions Overview", href: "/it-solutions" },
  { label: "Hospital Software (HMS & ERP)", href: "/it-solutions/hospital-software" },
  { label: "Custom Web & Mobile Apps", href: "/it-solutions/custom-software" },
  { label: "AI & Healthcare Automation", href: "/it-solutions/ai-automation" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, settings } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "it" | null>(null);

  const portalHref =
    user?.role === "SUPER_ADMIN" || user?.role === "BUSINESS_ADMIN" || user?.role === "CONTENT_EDITOR"
      ? "/admin"
      : user?.role === "DOCTOR"
      ? "/portal/doctor"
      : user?.role === "PATIENT"
      ? "/portal/patient"
      : "/login";

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/95 backdrop-blur-md">
      <div className="container-corporate flex h-20 items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 focus:outline-none">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-700 text-white shadow-sm">
            <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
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
            <span className="block text-[11px] font-medium uppercase tracking-wider text-teal-600">
              Consulting Services
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <Link
            href="/"
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/" ? "text-teal-600 bg-teal-50/70" : "text-ink hover:text-navy-700 hover:bg-surface"
            )}
          >
            Home
          </Link>
          <Link
            href="/about-us"
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/about-us" ? "text-teal-600 bg-teal-50/70" : "text-ink hover:text-navy-700 hover:bg-surface"
            )}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
              aria-expanded={openMenu === "services"}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface hover:text-navy-700"
            >
              Services <ChevronDown className="h-4 w-4 text-ink-subtle" />
            </button>
            {openMenu === "services" && (
              <div className="absolute left-0 top-full w-72 rounded-2xl border border-border bg-white p-2 shadow-card-hover">
                {SERVICE_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-teal-50 hover:text-navy-700"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-teal-600" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
                <div className="mt-1 border-t border-border pt-1">
                  <Link
                    href="/nabh-readiness-assessment"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center justify-between rounded-xl bg-navy-50 px-3 py-2 text-xs font-semibold text-navy-700 hover:bg-navy-100"
                  >
                    <span>NABH Readiness Assessment</span>
                    <span className="text-teal-600">Interactive →</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* IT Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("it")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "it" ? null : "it")}
              aria-expanded={openMenu === "it"}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface hover:text-navy-700"
            >
              IT Solutions <ChevronDown className="h-4 w-4 text-ink-subtle" />
            </button>
            {openMenu === "it" && (
              <div className="absolute left-0 top-full w-64 rounded-2xl border border-border bg-white p-2 shadow-card-hover">
                {IT_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-teal-50 hover:text-navy-700"
                  >
                    <Cpu className="h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/second-opinion"
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname.startsWith("/second-opinion") || pathname.startsWith("/doctors")
                ? "text-teal-600 bg-teal-50/70"
                : "text-ink hover:text-navy-700 hover:bg-surface"
            )}
          >
            Second Opinion
          </Link>
          <Link
            href="/projects"
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname.startsWith("/projects") ? "text-teal-600 bg-teal-50/70" : "text-ink hover:text-navy-700 hover:bg-surface"
            )}
          >
            Projects
          </Link>
          <Link
            href="/contact"
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/contact" ? "text-teal-600 bg-teal-50/70" : "text-ink hover:text-navy-700 hover:bg-surface"
            )}
          >
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href={portalHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-navy-700 transition hover:border-teal-500 hover:text-teal-600"
          >
            <UserCircle className="h-4 w-4" />
            {user ? user.full_name.split(" ")[0] : "Portal Login"}
          </Link>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-600"
          >
            <CalendarCheck className="h-4 w-4" />
            Book Consultation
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
        <div className="border-t border-border bg-white px-4 py-4 lg:hidden">
          <div className="space-y-1">
            <Link href="/" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-surface">
              Home
            </Link>
            <Link href="/about-us" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-surface">
              About Us
            </Link>
            <div className="pt-2 pb-1 px-3 text-xs font-bold uppercase tracking-wider text-ink-subtle">Services</div>
            {SERVICE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-1.5 text-sm text-ink hover:bg-surface"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 pb-1 px-3 text-xs font-bold uppercase tracking-wider text-ink-subtle">IT Solutions</div>
            {IT_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-1.5 text-sm text-ink hover:bg-surface"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/nabh-readiness-assessment" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-teal-600 hover:bg-teal-50">
              NABH Readiness Assessment
            </Link>
            <Link href="/projects" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-surface">
              Projects &amp; Clients
            </Link>
            <Link href="/blog" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-surface">
              Insights Blog
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-surface">
              Contact
            </Link>
            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-3">
              <Link
                href={portalHref}
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-lg border border-border px-4 py-2.5 text-center text-sm font-semibold text-navy-700"
              >
                {user ? `Account (${user.full_name})` : "Portal Login"}
              </Link>
              <Link
                href="/book-consultation"
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-lg bg-teal-500 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
