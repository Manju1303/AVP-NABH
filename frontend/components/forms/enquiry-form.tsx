"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { NINE_SERVICES } from "@/lib/site-data";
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
  defaultService = "Hospital Accreditation & Quality Consulting",
  sourcePage = "/",
  title = "Send an Enquiry",
  subtitle = "Share your requirements and our team will respond through your preferred contact channel.",
}: EnquiryFormProps) {
  const { settings } = useApp();
  const [fullName, setFullName] = useState("");
  const [organisationName, setOrganisationName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const apiBase = process.env.NEXT_PUBLIC_API_URL || "";

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello AVP DigiCare, I am ${fullName || "enquiring"} from ${organisationName || "our healthcare facility"} (${city || "India"}) regarding ${service}.`
  );

  function buildMailtoHref(): string {
    const subject = `AVP DigiCare Enquiry — ${service} (${organisationName || fullName || "Website"})`;
    const body = [
      `Full Name: ${fullName.trim()}`,
      `Hospital / Organisation: ${organisationName.trim() || "Not specified"}`,
      `Mobile Number: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `City: ${city.trim()}`,
      `Service Required: ${service}`,
      `Source Page: ${sourcePage}`,
      "",
      "Message:",
      message.trim() || "(No additional notes)",
    ].join("\n");
    return `mailto:${settings.contact_email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setFallbackMailto(null);

    if (!fullName.trim() || !phone.trim() || !email.trim() || !city.trim()) {
      setErrorMsg("Please complete Full Name, Mobile Number, Email, and City.");
      return;
    }
    if (!/^[+\d\s()-]{8,20}$/.test(phone.trim())) {
      setErrorMsg("Please enter a valid mobile or telephone number.");
      return;
    }
    if (!consent) {
      setErrorMsg("Please confirm consent under our Privacy Policy before submitting.");
      return;
    }

    if (!apiBase) {
      setFallbackMailto(buildMailtoHref());
      setErrorMsg(
        `Direct server submission requires configuring NEXT_PUBLIC_API_URL with the deployed enquiry API. You can send this pre-filled enquiry directly via email to ${settings.contact_email}.`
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
          city: city.trim(),
          required_service: service,
          message: message.trim(),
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

      setSuccessMsg("Your enquiry has been received by our consulting team.");
      setFullName("");
      setOrganisationName("");
      setPhone("");
      setEmail("");
      setCity("");
      setMessage("");
      setConsent(false);
    } catch (err) {
      setFallbackMailto(buildMailtoHref());
      setErrorMsg(
        err instanceof Error
          ? `${err.message} You can also send your pre-filled enquiry directly by email.`
          : "The enquiry server is currently unreachable. Please send your pre-filled enquiry by email."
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
        <h3 className="font-heading text-xl font-bold text-navy-700">{title}</h3>
        <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
      </div>

      {successMsg && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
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
              className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
            >
              <Mail className="h-4 w-4" />
              Send Pre-Filled Enquiry to {settings.contact_email}
            </a>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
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
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            Hospital / Organisation
          </label>
          <Input
            placeholder="Hospital, clinic, or organisation"
            value={organisationName}
            onChange={(e) => setOrganisationName(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            Mobile Number *
          </label>
          <Input
            required
            type="tel"
            placeholder="10-digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            Email *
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
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            City *
          </label>
          <Input
            required
            placeholder="e.g. Erode, Chennai, Coimbatore"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            Service Required *
          </label>
          <Select value={service} onChange={(e) => setService(e.target.value)}>
            {NINE_SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="TPA & Insurance Company Empanelment">
              TPA &amp; Insurance Company Empanelment
            </option>
            <option value="ROHINI / Government Schemes (PM-JAY, CGHS, ECHS, ESIC)">
              ROHINI / Government Schemes (PM-JAY, CGHS, ECHS, ESIC)
            </option>
          </Select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
          Message
        </label>
        <Textarea
          rows={3}
          placeholder="Tell us about your facility or enquiry..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-muted">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border text-teal-600 focus:ring-teal-500"
        />
        <span>
          I consent to AVP DigiCare Consulting Services using these details solely to respond to my
          enquiry in accordance with the Privacy Policy.
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          {submitting ? "Submitting..." : "Submit Enquiry"}
        </Button>
        {waUrl && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-lg border border-border px-5 text-sm font-semibold text-navy-700 hover:border-teal-500 hover:text-teal-600"
          >
            <MessageCircle className="h-4 w-4 text-teal-600" />
            WhatsApp Enquiry
          </a>
        )}
      </div>
    </form>
  );
}
