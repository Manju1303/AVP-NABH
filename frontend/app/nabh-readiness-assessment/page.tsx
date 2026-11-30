"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileWarning,
  ShieldAlert,
} from "lucide-react";
import { apiFetch, getApiBaseUrl } from "@/lib/api";
import { AssessmentSection } from "@/types";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/input";

interface Template {
  id: number;
  programme_code: string;
  programme_name: string;
  version: string;
  description: string;
  sections: AssessmentSection[];
}

interface AnswerState {
  compliance_status: "COMPLIANT" | "PARTIAL" | "NON_COMPLIANT" | "NA";
  notes: string;
  document_available: boolean;
}

interface ReportResult {
  assessment_id: number;
  hospital: { id: number; name: string; facility_type: string; bed_count: number; city: string };
  programme_name: string;
  template_version: string;
  overall_score: number;
  readiness_band: string;
  gap_count: number;
  sections: { code: string; title: string; score_pct: number; compliant: number; partial: number; gaps: number }[];
  missing_documents: string[];
  recommendations: string[];
  disclaimer: string;
}

export default function NabhReadinessAssessmentPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<number>(0);
  const [loadingTemplates, setLoadingTemplates] = useState(true);
  const [step, setStep] = useState<"setup" | "questions" | "report">("setup");

  // Hospital profile
  const [hospitalName, setHospitalName] = useState("");
  const [facilityType, setFacilityType] = useState("Multi-Speciality Hospital");
  const [bedCount, setBedCount] = useState("30");
  const [city, setCity] = useState("");
  const [district, setDistrict] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  // Assessment state
  const [assessmentId, setAssessmentId] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({});
  const [requestConsult, setRequestConsult] = useState(true);
  const [report, setReport] = useState<ReportResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<Template[]>("/nabh/templates")
      .then((rows) => {
        setTemplates(rows);
        if (rows.length > 0) setSelectedTemplateId(rows[0].id);
      })
      .catch(() => setError("Unable to load NABH assessment templates. Please ensure the backend server is running."))
      .finally(() => setLoadingTemplates(false));
  }, []);

  const activeTemplate = useMemo(
    () => templates.find((t) => t.id === selectedTemplateId) || null,
    [templates, selectedTemplateId]
  );

  const totalQuestions = useMemo(() => {
    if (!activeTemplate) return 0;
    return activeTemplate.sections.reduce((acc, s) => acc + s.questions.length, 0);
  }, [activeTemplate]);

  const answeredCount = Object.keys(answers).length;

  async function handleStart(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!activeTemplate) return;
    setBusy(true);
    try {
      const res = await apiFetch<{ assessment_id: number }>("/nabh/assessments/start", {
        method: "POST",
        body: JSON.stringify({
          template_id: activeTemplate.id,
          hospital: {
            name: hospitalName.trim(),
            facility_type: facilityType,
            bed_count: Number(bedCount) || 10,
            city: city.trim(),
            district: district.trim(),
            state: "Tamil Nadu",
            contact_person: contactPerson.trim(),
            contact_email: contactEmail.trim(),
            contact_phone: contactPhone.trim(),
          },
        }),
      });
      setAssessmentId(res.assessment_id);
      // Pre-populate default answers map
      const init: Record<number, AnswerState> = {};
      activeTemplate.sections.forEach((sec) =>
        sec.questions.forEach((q) => {
          init[q.id] = { compliance_status: "PARTIAL", notes: "", document_available: false };
        })
      );
      setAnswers(init);
      setStep("questions");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start assessment.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit() {
    if (!assessmentId) return;
    setBusy(true);
    setError(null);
    try {
      const payload = {
        answers: Object.entries(answers).map(([qid, st]) => ({
          question_id: Number(qid),
          compliance_status: st.compliance_status,
          notes: st.notes,
          document_available: st.document_available,
        })),
        request_consultation: requestConsult,
      };
      const result = await apiFetch<ReportResult>(`/nabh/assessments/${assessmentId}/submit`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setReport(result);
      setStep("report");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit assessment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "NABH Accreditation", href: "/nabh-accreditation" },
          { label: "Readiness Assessment" },
        ]}
      />

      <section className="border-b border-border bg-gradient-to-br from-teal-50/90 via-white to-sky-50/80 py-12">
        <div className="container-corporate max-w-4xl">
          <Badge variant="teal">
            Interactive Quality Self-Assessment
          </Badge>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-navy-800 sm:text-4xl">
            NABH Readiness Self-Assessment &amp; Gap Analysis
          </h1>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">
            Evaluate your hospital&apos;s preliminary readiness across applicable standards and
            download a structured gap-analysis PDF report.
          </p>
        </div>
      </section>

      <section className="bg-surface py-12">
        <div className="container-corporate max-w-5xl space-y-6">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <p>
              <strong>Preliminary Self-Assessment Notice:</strong> Reports generated here are
              preliminary internal readiness indicators prepared by AVP DigiCare Consulting Services.
              They do NOT constitute official NABH evaluations or accreditation decisions.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
              <AlertCircle className="h-5 w-5 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          {step === "setup" && (
            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-navy-700">
                Step 1: Facility Profile &amp; Programme Selection
              </h2>
              {loadingTemplates ? (
                <p className="mt-4 text-sm text-ink-muted">Loading NABH assessment templates...</p>
              ) : (
                <form onSubmit={handleStart} className="mt-5 space-y-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-navy-700">
                      Select NABH Assessment Programme *
                    </label>
                    <div className="grid gap-3 md:grid-cols-3">
                      {templates.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setSelectedTemplateId(t.id)}
                          className={`rounded-xl border p-4 text-left transition ${
                            selectedTemplateId === t.id
                              ? "border-teal-500 bg-teal-50/70 ring-2 ring-teal-500/20"
                              : "border-border bg-white hover:border-navy-300"
                          }`}
                        >
                          <p className="text-xs font-bold text-teal-600">v{t.version}</p>
                          <p className="mt-1 font-heading text-sm font-bold text-navy-700">
                            {t.programme_name}
                          </p>
                          <p className="mt-1 text-xs text-ink-muted">{t.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                        Hospital / Facility Name *
                      </label>
                      <Input required value={hospitalName} onChange={(e) => setHospitalName(e.target.value)} placeholder="e.g. Sri Care Hospital" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                        Facility Type *
                      </label>
                      <Select value={facilityType} onChange={(e) => setFacilityType(e.target.value)}>
                        <option value="Multi-Speciality Hospital">Multi-Speciality Hospital</option>
                        <option value="Small Healthcare Organisation (SHCO)">Small Healthcare Organisation (SHCO)</option>
                        <option value="Nursing Home">Nursing Home</option>
                        <option value="Clinic / Day-Care Centre">Clinic / Day-Care Centre</option>
                        <option value="Diagnostic Centre">Diagnostic Centre</option>
                      </Select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                        Bed Count *
                      </label>
                      <Input required type="number" min={1} value={bedCount} onChange={(e) => setBedCount(e.target.value)} />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                        City *
                      </label>
                      <Input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Erode" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                        District
                      </label>
                      <Input value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="e.g. Erode District" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                        Coordinator / Contact Person *
                      </label>
                      <Input required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} placeholder="Dr. / Quality Head Name" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                        Email *
                      </label>
                      <Input required type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="quality@hospital.org" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                        Phone *
                      </label>
                      <Input required type="tel" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} placeholder="Phone number" />
                    </div>
                  </div>

                  <Button type="submit" disabled={busy || !activeTemplate} size="lg">
                    <ClipboardCheck className="h-4 w-4" />
                    {busy ? "Initialising Assessment..." : "Begin Readiness Questionnaire"}
                  </Button>
                </form>
              )}
            </Card>
          )}

          {step === "questions" && activeTemplate && (
            <div className="space-y-6">
              <Card className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase text-teal-600">
                      {activeTemplate.programme_name} (v{activeTemplate.version})
                    </p>
                    <h2 className="font-heading text-lg font-bold text-navy-700">
                      {hospitalName} — Compliance &amp; Documentation Check
                    </h2>
                  </div>
                  <Badge variant="navy">
                    {answeredCount} / {totalQuestions} Items Tracked
                  </Badge>
                </div>
              </Card>

              {activeTemplate.sections.map((sec) => (
                <Card key={sec.id} className="p-6 space-y-5">
                  <div className="border-b border-border pb-3">
                    <span className="text-xs font-bold text-teal-600">{sec.code}</span>
                    <h3 className="font-heading text-lg font-bold text-navy-700">{sec.title}</h3>
                    <p className="text-xs text-ink-muted">{sec.description}</p>
                  </div>

                  {sec.questions.map((q) => {
                    const current = answers[q.id] || {
                      compliance_status: "PARTIAL",
                      notes: "",
                      document_available: false,
                    };
                    return (
                      <div key={q.id} className="rounded-xl border border-border bg-surface/60 p-4 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-navy-700">
                            <span className="mr-1.5 text-teal-600">[{q.code}]</span>
                            {q.question_text}
                          </p>
                        </div>
                        <p className="text-xs text-ink-muted">Guidance: {q.guidance}</p>
                        <p className="text-xs font-medium text-navy-600">
                          Expected Document: {q.required_document}
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="mb-1 block text-[11px] font-bold uppercase text-ink-subtle">
                              Compliance Status
                            </label>
                            <Select
                              value={current.compliance_status}
                              onChange={(e) =>
                                setAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: {
                                    ...current,
                                    compliance_status: e.target.value as AnswerState["compliance_status"],
                                  },
                                }))
                              }
                            >
                              <option value="COMPLIANT">Compliant</option>
                              <option value="PARTIAL">Partially Implemented</option>
                              <option value="NON_COMPLIANT">Non-Compliant / Gap</option>
                              <option value="NA">Not Applicable</option>
                            </Select>
                          </div>

                          <div className="flex items-end pb-2">
                            <label className="flex items-center gap-2 text-xs font-semibold text-navy-700">
                              <input
                                type="checkbox"
                                checked={current.document_available}
                                onChange={(e) =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: { ...current, document_available: e.target.checked },
                                  }))
                                }
                                className="h-4 w-4 rounded border-border text-teal-600"
                              />
                              Required SOP / Record Available
                            </label>
                          </div>
                        </div>

                        <Textarea
                          rows={2}
                          placeholder="Optional observations or gap notes..."
                          value={current.notes}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: { ...current, notes: e.target.value },
                            }))
                          }
                        />
                      </div>
                    );
                  })}
                </Card>
              ))}

              <Card className="p-6 space-y-4">
                <label className="flex items-center gap-2.5 text-sm font-medium text-navy-700">
                  <input
                    type="checkbox"
                    checked={requestConsult}
                    onChange={(e) => setRequestConsult(e.target.checked)}
                    className="h-4 w-4 rounded border-border text-teal-600"
                  />
                  Request an AVP DigiCare NABH advisor to review this preliminary gap report with our team.
                </label>

                <div className="flex flex-wrap gap-3">
                  <Button type="button" onClick={handleSubmit} disabled={busy} size="lg">
                    {busy ? "Scoring & Generating Report..." : "Generate Preliminary Gap Report"}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setStep("setup")}>
                    Back to Facility Profile
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {step === "report" && report && (
            <div className="space-y-6">
              <Card className="p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <Badge variant="teal">Preliminary Self-Assessment #{report.assessment_id}</Badge>
                    <h2 className="mt-2 font-heading text-2xl font-extrabold text-navy-700">
                      {report.hospital.name} ({report.hospital.city})
                    </h2>
                    <p className="text-sm text-ink-muted">
                      {report.programme_name} · Version {report.template_version}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-teal-200 bg-teal-50 px-6 py-4 text-center">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">Preliminary Score</p>
                    <p className="font-heading text-3xl font-extrabold text-navy-800">{report.overall_score}%</p>
                    <p className="text-xs font-medium text-teal-700">{report.readiness_band}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`${getApiBaseUrl()}/nabh/assessments/${report.assessment_id}/pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-600"
                  >
                    <Download className="h-4 w-4" />
                    Download Preliminary PDF Report
                  </a>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setStep("setup");
                      setReport(null);
                    }}
                  >
                    Start Another Assessment
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-heading text-lg font-bold text-navy-700">
                  Section Compliance Breakdown
                </h3>
                <div className="mt-4 space-y-4">
                  {report.sections.map((sec) => (
                    <div key={sec.code}>
                      <div className="flex justify-between text-sm font-semibold text-navy-700">
                        <span>{sec.title}</span>
                        <span>{sec.score_pct}%</span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-surface-muted">
                        <div
                          className="h-full rounded-full bg-teal-500"
                          style={{ width: `${sec.score_pct}%` }}
                        />
                      </div>
                      <p className="mt-1 text-xs text-ink-subtle">
                        Compliant: {sec.compliant} · Partial: {sec.partial} · Gaps: {sec.gaps}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="p-6">
                  <div className="flex items-center gap-2 text-navy-700">
                    <FileWarning className="h-5 w-5 text-amber-600" />
                    <h3 className="font-heading text-lg font-bold">Missing Documentation Indicators</h3>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                    {report.missing_documents.length === 0 ? (
                      <li>No missing required documents flagged.</li>
                    ) : (
                      report.missing_documents.map((doc) => <li key={doc}>• {doc}</li>)
                    )}
                  </ul>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-2 text-navy-700">
                    <CheckCircle2 className="h-5 w-5 text-teal-600" />
                    <h3 className="font-heading text-lg font-bold">Priority Action Recommendations</h3>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                    {report.recommendations.length === 0 ? (
                      <li>Continue periodic internal audits and quality reviews.</li>
                    ) : (
                      report.recommendations.map((rec) => <li key={rec}>• {rec}</li>)
                    )}
                  </ul>
                </Card>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
