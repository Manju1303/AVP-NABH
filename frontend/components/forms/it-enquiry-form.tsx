"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Cpu } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";

export function ItProjectEnquiryForm({ defaultCategory = "Hospital Management System (HMS)" }: { defaultCategory?: string }) {
  const [contactName, setContactName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [solutionCategory, setSolutionCategory] = useState(defaultCategory);
  const [bedCount, setBedCount] = useState("");
  const [timeline, setTimeline] = useState("1–3 Months");
  const [requirements, setRequirements] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!contactName.trim() || !email.trim() || !phone.trim() || !requirements.trim()) {
      setError("Please fill in your name, email, phone, and project requirements.");
      return;
    }
    if (!consent) {
      setError("Please accept the privacy consent checkbox.");
      return;
    }

    setSubmitting(true);
    try {
      await apiFetch("/it-requests", {
        method: "POST",
        body: JSON.stringify({
          contact_name: contactName.trim(),
          organization_name: organizationName.trim() || "Healthcare Facility",
          email: email.trim(),
          phone: phone.trim(),
          solution_category: solutionCategory,
          hospital_beds: bedCount ? Number(bedCount) : null,
          target_timeline: timeline,
          requirements: requirements.trim(),
          consent_accepted: consent,
        }),
      });
      setSuccess("Your IT project enquiry has been logged for our healthcare engineering desk.");
      setContactName("");
      setOrganizationName("");
      setEmail("");
      setPhone("");
      setBedCount("");
      setRequirements("");
      setConsent(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit IT request.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-card sm:p-8">
      <div className="border-b border-border pb-4">
        <h3 className="font-heading text-xl font-bold text-navy-700">Request Healthcare IT Proposal</h3>
        <p className="mt-1 text-sm text-ink-muted">
          Scope an HMS/ERP deployment, EMR integration, custom app, or AI workflow automation.
        </p>
      </div>

      {success && (
        <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>{success}</p>
        </div>
      )}
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <p>{error}</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">Contact Name *</label>
          <Input required value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Your name" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">Hospital / Organisation</label>
          <Input value={organizationName} onChange={(e) => setOrganizationName(e.target.value)} placeholder="Hospital or clinic name" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">Email *</label>
          <Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="it@hospital.org" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">Phone *</label>
          <Input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Contact phone" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">Solution Category *</label>
          <Select value={solutionCategory} onChange={(e) => setSolutionCategory(e.target.value)}>
            <option value="Hospital Management System (HMS)">Hospital Management System (HMS)</option>
            <option value="Hospital ERP & Billing">Hospital ERP &amp; Billing</option>
            <option value="EMR / EHR Integration">EMR / EHR Integration</option>
            <option value="Custom Web / Mobile Application">Custom Web / Mobile Application</option>
            <option value="AI Chatbot & Workflow Automation">AI Chatbot &amp; Workflow Automation</option>
            <option value="Cloud Infrastructure & Networking">Cloud Infrastructure &amp; Networking</option>
            <option value="Telemedicine Platform Integration">Telemedicine Platform Integration</option>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">Bed Count</label>
            <Input type="number" min={0} value={bedCount} onChange={(e) => setBedCount(e.target.value)} placeholder="e.g. 50" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">Timeline</label>
            <Select value={timeline} onChange={(e) => setTimeline(e.target.value)}>
              <option value="Immediate">Immediate</option>
              <option value="1–3 Months">1–3 Months</option>
              <option value="3–6 Months">3–6 Months</option>
              <option value="Exploratory">Exploratory</option>
            </Select>
          </div>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-700">Technical Requirements *</label>
        <Textarea
          required
          rows={3}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Describe modules needed (OPD, IPD, Billing, Pharmacy, Lab, Patient App, Analytics, Cloud)..."
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-ink-muted">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-border text-teal-600"
        />
        <span>I consent to AVP DigiCare reviewing this IT project request under the Privacy Policy.</span>
      </label>

      <Button type="submit" disabled={submitting} size="lg">
        <Cpu className="h-4 w-4" />
        {submitting ? "Submitting..." : "Submit IT Project Request"}
      </Button>
    </form>
  );
}
