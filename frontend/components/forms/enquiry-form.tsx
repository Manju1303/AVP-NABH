"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { EIGHT_SERVICES } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";

interface EnquiryFormProps {
  defaultService?: string;
  sourcePage?: string;
  title?: string;
  subtitle?: string;
}

export function EnquiryForm({
  defaultService = "NABH & Hospital Accreditation Consulting",
  sourcePage = "/",
  title = "Request a Consultation",
  subtitle = "Share your requirement and our team will respond through your preferred channel.",
}: EnquiryFormProps) {
  const { settings } = useApp();
  const [fullName, setFullName] = useState("");
  const [organisationName, setOrganisationName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState(defaultService);
  const [requirement, setRequirement] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const apiBase = process.env.NEXT_PUBLIC_API_URL || "";

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello AVP DigiCare, I am ${fullName || "enquiring"} from ${organisationName || "our healthcare facility"} (${location || "India"}) regarding ${service}.`
  );

  function buildMailtoHref(): string {
    const subject = `AVP DigiCare Consultation — ${service} (${organisationName || fullName || "Website"})`;
    const body = [
      `Full Name: ${fullName.trim()}`,
      `Hospital / Organisation: ${organisationName.trim() || "Not specified"}`,
      `Phone Number: ${phone.trim()}`,
      `Email Address: ${email.trim()}`,
      `Location: ${location.trim()}`,
      `Required Service: ${service}`,
      `Source Page: ${sourcePage}`,
      "",
      "Brief Requirement:",
      requirement.trim() || "(No additional notes)",
    ].join("\n");
    return `mailto:${settings.contact_email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setFallbackMailto(null);

    if (!fullName.trim() || !phone.trim() || !email.trim() || !location.trim()) {
      setErrorMsg("Please complete Full Name, Phone Number, Email Address, and Location.");
      return;
    }
    if (!/^[+\d\s()-]{8,20}$/.test(phone.trim())) {
      setErrorMsg("Please enter a valid telephone or mobile number.");
      return;
    }
    if (!consent) {
      setErrorMsg("Please confirm consent under our Privacy Policy before submitting.");
      return;
    }

    if (!apiBase) {
      setFallbackMailto(buildMailtoHref());
      setErrorMsg(
        `Direct server submission is currently unavailable in this static build. Please send your pre-filled consultation request directly by email to ${settings.contact_email}.`
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${apiBase}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName.trim(),
          organisation_name: organisationName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: location.trim(),
          required_service: service,
          message: requirement.trim(),
          consent_accepted: true,
          source_page: sourcePage,
        }),
      });

      if (!res.ok) {
        let detail = `Submission could not be completed (${res.status}).`;
        try {
          const data = await res.json();
          if (data?.detail) detail = String(data.detail);
        } catch {
          // retain default detail
        }
        throw new Error(detail);
      }

      setSuccessMsg("Your consultation request has been received by the AVP DigiCare team.");
      setFullName("");
      setOrganisationName("");
      setPhone("");
      setEmail("");
      setLocation("");
      setRequirement("");
      setConsent(false);
    } catch (err) {
      setFallbackMailto(buildMailtoHref());
      setErrorMsg(
        err instanceof Error
          ? `${err.message} You can also send your pre-filled request directly by email.`
          : "The enquiry service is currently unreachable. Please send your pre-filled request by email."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8"
      noValidate
    >
      <div className="border-b border-border pb-4">
        <h3 className="font-heading text-xl font-bold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-ink-subtle">{subtitle}</p>
      </div>

      {successMsg && (
        <div className="flex items-start gap-3 rounded-xl border border-brand-teal/30 bg-brand-soft/60 p-4 text-sm text-brand-deep">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
          <p>{successMsg}</p>
        </div>
      )}

      {errorMsg && (
        <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <p>{errorMsg}</p>
          </div>
          {fallbackMailto && (
            <a
              href={fallbackMailto}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-deep px-4 py-2 text-xs font-semibold text-white hover:bg-brand-teal"
            >
              <Mail className="h-4 w-4" />
              Email Pre-Filled Request to {settings.contact_email}
            </a>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink">
            Full Name *
          </label>
          <Input
            required
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink">
            Hospital / Organisation
          </label>
          <Input
            placeholder="Hospital, clinic, or organisation"
            value={organisationName}
            onChange={(e) => setOrganisationName(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink">
            Phone Number *
          </label>
          <Input
            required
            type="tel"
            placeholder="Phone or mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink">
            Email Address *
          </label>
          <Input
            required
            type="email"
            placeholder="name@hospital.org"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink">
            Location *
          </label>
          <Input
            required
            placeholder="City / State"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink">
            Required Service *
          </label>
          <Select value={service} onChange={(e) => setService(e.target.value)}>
            {EIGHT_SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="TPA, Insurance & Government Empanelment">
              TPA, Insurance &amp; Government Empanelment
            </option>
          </Select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink">
          Brief Requirement
        </label>
        <Textarea
          rows={3}
          placeholder="Outline your hospital goals, accreditation stage, or technology requirements..."
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-subtle">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border text-brand-teal focus:ring-brand-teal"
        />
        <span>
          I consent to AVP DigiCare Consulting Services using these details solely to respond to my
          consultation request in accordance with the Privacy Policy.
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          {submitting ? "Submitting..." : "Submit Consultation Request"}
        </Button>
        {waUrl && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-lg border border-border px-5 text-sm font-semibold text-brand-deep transition-colors hover:border-brand-teal hover:bg-brand-soft/50"
          >
            <MessageCircle className="h-4 w-4 text-brand-teal" />
            WhatsApp Desk
          </a>
        )}
      </div>
    </form>
  );
}
