"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Send, MessageCircle } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { EIGHT_DIVISIONS } from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/utils";
import { useApp } from "@/components/providers/app-provider";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";

interface EnquiryFormProps {
  mode?: "lead" | "booking";
  defaultService?: string;
  sourcePage?: string;
  title?: string;
  subtitle?: string;
}

export function EnquiryForm({
  mode = "lead",
  defaultService = "NABH Accreditation & Quality Consulting",
  sourcePage = "/",
  title,
  subtitle,
}: EnquiryFormProps) {
  const { settings } = useApp();
  const [contactPerson, setContactPerson] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState(defaultService);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("10:00 AM");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello AVP DigiCare, I am ${contactPerson || "an enquiry"} from ${hospitalName || "our healthcare facility"} (${location || "Tamil Nadu"}) interested in ${service}.`
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!contactPerson.trim() || !phone.trim() || !email.trim() || !location.trim()) {
      setErrorMsg("Please fill in all required contact fields.");
      return;
    }
    if (!consent) {
      setErrorMsg("Please confirm consent to process your enquiry under our Privacy Policy.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "booking") {
        await apiFetch("/bookings", {
          method: "POST",
          body: JSON.stringify({
            contact_person: contactPerson.trim(),
            hospital_name: hospitalName.trim() || "Individual / Clinic",
            phone: phone.trim(),
            email: email.trim(),
            location: location.trim(),
            service_name: service,
            preferred_date: preferredDate || new Date(Date.now() + 86400000).toISOString().slice(0, 10),
            preferred_time: preferredTime,
            notes: message.trim(),
            consent_accepted: consent,
          }),
        });
        setSuccessMsg(
          "Your consultation booking request has been logged (Status: NEW). Our team will review and confirm via email or configured contact channels."
        );
      } else {
        await apiFetch("/leads", {
          method: "POST",
          body: JSON.stringify({
            contact_person: contactPerson.trim(),
            hospital_name: hospitalName.trim() || "Not specified",
            phone: phone.trim(),
            email: email.trim(),
            location: location.trim(),
            required_service: service,
            message: message.trim(),
            consent_accepted: consent,
            source_page: sourcePage,
          }),
        });
        setSuccessMsg(
          "Thank you. Your enquiry has been securely recorded. Our healthcare consulting desk will follow up shortly."
        );
      }
      setContactPerson("");
      setHospitalName("");
      setPhone("");
      setEmail("");
      setLocation("");
      setMessage("");
      setConsent(false);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please try again or email avpdigicare@gmail.com."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
      {(title || subtitle) && (
        <div className="border-b border-border pb-4">
          {title && <h3 className="font-heading text-xl font-bold text-navy-700">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>}
        </div>
      )}

      {successMsg && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-medium">{successMsg}</p>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Continue on WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <p>{errorMsg}</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            Contact Person *
          </label>
          <Input
            required
            placeholder="Dr. / Administrator Name"
            value={contactPerson}
            onChange={(e) => setContactPerson(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            Hospital / Organisation Name
          </label>
          <Input
            placeholder="e.g. City Multi-Speciality Hospital"
            value={hospitalName}
            onChange={(e) => setHospitalName(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            Phone Number *
          </label>
          <Input
            required
            type="tel"
            placeholder="10-digit mobile or landline"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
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
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            City / District *
          </label>
          <Input
            required
            placeholder="e.g. Erode, Chennai, Coimbatore"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
            Required Service *
          </label>
          <Select value={service} onChange={(e) => setService(e.target.value)}>
            {EIGHT_DIVISIONS.map((d) => (
              <option key={d.slug} value={d.title}>
                {d.title}
              </option>
            ))}
            <option value="Full NABH / Pre-NABH / SHCO / QCI Accreditation">Full NABH / Pre-NABH / SHCO / QCI Accreditation</option>
            <option value="TPA & Insurance Company Empanelment">TPA &amp; Insurance Company Empanelment</option>
            <option value="GIC & GIPSA Panel Empanelment">GIC &amp; GIPSA Panel Empanelment</option>
            <option value="ROHINI Registration">ROHINI Registration</option>
            <option value="Ayushman Bharat (AB-PMJAY) / CMCHIS Empanelment">Ayushman Bharat (AB-PMJAY) / CMCHIS Empanelment</option>
            <option value="CGHS / ECHS / ESIC / DGHS Empanelment">CGHS / ECHS / ESIC / DGHS Empanelment</option>
            <option value="Hospital Software / HMS / ERP">Hospital Software / HMS / ERP</option>
            <option value="Custom Healthcare Software / AI">Custom Healthcare Software / AI</option>
            <option value="NABH Readiness Assessment Follow-up">NABH Readiness Assessment Follow-up</option>
          </Select>
        </div>

        {mode === "booking" && (
          <>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
                Preferred Date *
              </label>
              <Input
                type="date"
                required
                min={new Date().toISOString().slice(0, 10)}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
                Preferred Time Slot *
              </label>
              <Select value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)}>
                <option value="10:00 AM">10:00 AM – 11:00 AM IST</option>
                <option value="11:30 AM">11:30 AM – 12:30 PM IST</option>
                <option value="02:30 PM">02:30 PM – 03:30 PM IST</option>
                <option value="04:30 PM">04:30 PM – 05:30 PM IST</option>
              </Select>
            </div>
          </>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">
          Requirement Summary
        </label>
        <Textarea
          rows={3}
          placeholder="Tell us about your hospital bed count, accreditation target, IT requirements, or consultation goals..."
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
          I consent to AVP DigiCare Consulting Services processing my submitted contact details for responding to this
          enquiry in accordance with the Privacy Policy and applicable Indian DPDP guidelines.
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          {submitting
            ? "Submitting..."
            : mode === "booking"
            ? "Request Consultation Slot"
            : "Submit Enquiry"}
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
