"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { EIGHT_SERVICES } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";

export function Navbar() {
  const pathname = usePathname();
  const { settings } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const linkClass = (active: boolean) =>
    cn(
      "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/40",
      active
        ? "text-brand-deep font-semibold after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-teal"
        : "text-ink hover:text-brand-deep"
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-white/95 shadow-soft backdrop-blur-md"
          : "border-b border-transparent bg-white/80 backdrop-blur-sm"
      )}
    >
      <div className="container-corporate flex h-20 items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/40"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-deep text-white shadow-sm">
            <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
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
          <div className="leading-tight">
            <span className="block font-heading text-lg font-extrabold tracking-tight text-brand-deep">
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
            About
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              aria-expanded={servicesOpen}
              onFocus={() => setServicesOpen(true)}
              className={cn(
                "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/40",
                pathname === "/services"
                  ? "text-brand-deep font-semibold"
                  : "text-ink hover:text-brand-deep"
              )}
            >
              Services
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-ink-subtle transition-transform duration-200",
                  servicesOpen && "rotate-180 text-brand-teal"
                )}
              />
            </Link>

            {servicesOpen && (
              <div
                className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-2.5"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setServicesOpen(false);
                }}
              >
                <div className="rounded-2xl border border-border bg-white p-5 shadow-lift">
                  <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
                    <div>
                      <p className="font-heading text-xs font-bold uppercase tracking-wider text-brand-deep">
                        8 Integrated Healthcare Divisions
                      </p>
                      <p className="text-xs text-ink-subtle">
                        Consulting, empanelment, operations, technology &amp; specialist support
                      </p>
                    </div>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-teal hover:text-brand-deep"
                    >
                      View all
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {EIGHT_SERVICES.map((svc) => (
                      <Link
                        key={svc.id}
                        href={svc.href}
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-start gap-2.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-soft/60"
                      >
                        <span className="mt-0.5 font-heading text-xs font-bold text-brand-teal">
                          {svc.number}
                        </span>
                        <div>
                          <span className="block text-sm font-semibold text-ink group-hover:text-brand-deep">
                            {svc.shortTitle}
                          </span>
                          <span className="line-clamp-1 text-xs text-ink-subtle">
                            {svc.summary}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/it-solutions" className={linkClass(pathname === "/it-solutions")}>
            IT Solutions
          </Link>
          <Link href="/second-opinion" className={linkClass(pathname === "/second-opinion")}>
            Second Opinion
          </Link>
          <Link href="/contact" className={linkClass(pathname === "/contact")}>
            Contact
          </Link>
        </nav>

        {/* Right Primary CTA */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/contact#enquiry"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal/40"
          >
            Book a Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink hover:bg-brand-soft/50 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-border bg-white lg:hidden">
          <nav className="container-corporate flex flex-col gap-1 py-5" aria-label="Mobile navigation">
            <Link
              href="/"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-brand-soft/60"
            >
              Home
            </Link>
            <Link
              href="/about-us"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-brand-soft/60"
            >
              About
            </Link>
            <Link
              href="/services"
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-brand-deep hover:bg-brand-soft/60"
            >
              Services (All 8 Divisions)
            </Link>
            <Link
              href="/it-solutions"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-brand-soft/60"
            >
              IT Solutions
            </Link>
            <Link
              href="/second-opinion"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-brand-soft/60"
            >
              Second Opinion
            </Link>
            <Link
              href="/contact"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-brand-soft/60"
            >
              Contact
            </Link>

            <div className="mt-4 border-t border-border pt-4">
              <Link
                href="/contact#enquiry"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-deep px-4 py-3 text-sm font-semibold text-white hover:bg-brand-teal"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
