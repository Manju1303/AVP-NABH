"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Download,
  FileUp,
  LogOut,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import { apiFetch, getApiBaseUrl } from "@/lib/api";
import { useApp } from "@/components/providers/app-provider";
import { MEDICAL_SPECIALTIES } from "@/lib/site-data";
import { DoctorPublic } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/input";

interface ConsultationItem {
  id: number;
  specialty: string;
  doctor_name: string;
  preferred_date: string | null;
  consultation_type: string;
  status: string;
  chief_complaint: string;
  clinical_questions: string;
  patient_feedback: string;
  created_at: string;
  opinions: {
    id: number;
    doctor_name: string;
    opinion_summary: string;
    recommendations: string;
    authored_by_human_clinician: boolean;
    issued_at: string;
  }[];
}

interface PatientDoc {
  id: number;
  original_filename: string;
  consultation_id: number | null;
  file_size_bytes: number;
  uploaded_at: string;
}

function PatientPortalContent() {
  const searchParams = useSearchParams();
  const initialDoctorId = searchParams.get("doctorId") || "";
  const { user, token, logout, settings } = useApp();

  const [doctors, setDoctors] = useState<DoctorPublic[]>([]);
  const [consultations, setConsultations] = useState<ConsultationItem[]>([]);
  const [documents, setDocuments] = useState<PatientDoc[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Consultation request form
  const [specialty, setSpecialty] = useState(MEDICAL_SPECIALTIES[0]);
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [preferredDate, setPreferredDate] = useState("");
  const [complaint, setComplaint] = useState("");
  const [questions, setQuestions] = useState("");
  const [consent, setConsent] = useState(false);

  // Upload form
  const [uploadConsultId, setUploadConsultId] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const loadData = useCallback(async () => {
    if (!token) return;
    try {
      const [docs, cons, files] = await Promise.all([
        apiFetch<DoctorPublic[]>("/doctors"),
        apiFetch<ConsultationItem[]>("/medical/patient/consultations", { token }),
        apiFetch<PatientDoc[]>("/medical/patient/documents", { token }),
      ]);
      setDoctors(docs);
      setConsultations(cons);
      setDocuments(files);
    } catch {
      // handled in UI
    }
  }, [token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (!user || !token) {
    return (
      <section className="bg-surface py-16">
        <div className="container-corporate max-w-lg text-center">
          <Card className="p-8 space-y-4">
            <Stethoscope className="mx-auto h-9 w-9 text-teal-600" />
            <h1 className="font-heading text-2xl font-bold text-navy-700">Patient Portal</h1>
            <p className="text-sm text-ink-muted">
              Sign in with a Patient account to request specialist second opinions, upload medical
              reports securely, and read clinician opinions.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/login" className="rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white">
                Sign In
              </Link>
              <Link href="/register" className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-navy-700">
                Register as Patient
              </Link>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  if (user.role !== "PATIENT") {
    return (
      <section className="bg-surface py-16">
        <div className="container-corporate max-w-lg text-center">
          <Card className="p-8">
            <h1 className="font-heading text-xl font-bold text-navy-700">
              Signed in as {user.role}
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              Switch to a Patient account to access patient consultation workflows.
            </p>
          </Card>
        </div>
      </section>
    );
  }

  async function handleRequestConsultation(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);
    if (!consent) {
      setErrorMsg("Informed telemedicine & privacy consent is required.");
      return;
    }
    try {
      await apiFetch("/medical/patient/consultations", {
        method: "POST",
        token,
        body: JSON.stringify({
          doctor_id: doctorId ? Number(doctorId) : null,
          specialty,
          preferred_date: preferredDate || null,
          chief_complaint: complaint,
          clinical_questions: questions,
          consultation_type: settings.telemedicine_enabled ? "VIDEO_SECOND_OPINION" : "WRITTEN_SECOND_OPINION",
          consent_accepted: consent,
        }),
      });
      setStatusMsg("Second opinion request submitted securely.");
      setComplaint("");
      setQuestions("");
      setConsent(false);
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to request second opinion.");
    }
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedFile) return;
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      if (uploadConsultId) formData.append("consultation_id", uploadConsultId);
      await apiFetch("/medical/patient/documents", {
        method: "POST",
        token,
        body: formData,
      });
      setStatusMsg("Medical report uploaded to private storage.");
      setSelectedFile(null);
      await loadData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed.");
    }
  }

  async function handleDownload(docId: number, filename: string) {
    const res = await fetch(`${getApiBaseUrl()}/medical/documents/${docId}/download`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="bg-surface py-10">
      <div className="container-corporate space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy-800 p-6 text-white">
          <div>
            <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
              Patient Second Opinion Portal
            </Badge>
            <h1 className="mt-2 font-heading text-2xl font-bold text-white">
              Welcome, {user.full_name}
            </h1>
            <p className="text-xs text-slate-300">
              Encrypted clinical submissions · Informed consent logging · Private medical report vault
            </p>
          </div>
          <Button type="button" variant="outline" onClick={logout}>
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <p>
            <strong>Clinical Safety Notice:</strong> Not for medical emergencies. All opinions are
            authored by verified human specialists. Video teleconsultation activates only when
            enabled by platform governance ({settings.telemedicine_enabled ? "Enabled" : "Written Second Opinion Active"}).
          </p>
        </div>

        {statusMsg && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
            {errorMsg}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Request Form */}
          <Card className="p-6 lg:col-span-6">
            <h2 className="font-heading text-lg font-bold text-navy-700">
              Request Specialist Second Opinion
            </h2>
            <form onSubmit={handleRequestConsultation} className="mt-4 space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Specialty *</label>
                  <Select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
                    {MEDICAL_SPECIALTIES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </Select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                    Verified Specialist (Optional)
                  </label>
                  <Select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
                    <option value="">Assign via Clinical Desk</option>
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.full_name} ({d.specialty})
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">Preferred Review Date</label>
                <Input type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                  Primary Symptoms / Diagnosis Summary *
                </label>
                <Textarea required rows={3} value={complaint} onChange={(e) => setComplaint(e.target.value)} placeholder="Describe current clinical context..." />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                  Specific Questions for Specialist
                </label>
                <Textarea rows={2} value={questions} onChange={(e) => setQuestions(e.target.value)} placeholder="Questions about treatment options or diagnostics..." />
              </div>

              <label className="flex items-start gap-2 text-xs text-ink-muted">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border text-teal-600"
                />
                <span>
                  I provide informed consent for specialist medical review and private medical
                  record storage, and acknowledge this is not an emergency service.
                </span>
              </label>

              <Button type="submit">Submit Second Opinion Request</Button>
            </form>
          </Card>

          {/* Upload Reports */}
          <Card className="p-6 lg:col-span-6">
            <h2 className="font-heading text-lg font-bold text-navy-700">
              Private Medical Report Upload
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Accepted formats: PDF, PNG, JPG, WEBP (max 10 MB). Stored privately with access logging.
            </p>
            <form onSubmit={handleUpload} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                  Link to Consultation
                </label>
                <Select value={uploadConsultId} onChange={(e) => setUploadConsultId(e.target.value)}>
                  <option value="">General Patient Vault</option>
                  {consultations.map((c) => (
                    <option key={c.id} value={c.id}>
                      Case #{c.id} — {c.specialty} ({c.status})
                    </option>
                  ))}
                </Select>
              </div>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="block w-full text-sm text-ink-muted file:mr-3 file:rounded-lg file:border-0 file:bg-teal-50 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-teal-700"
              />
              <Button type="submit" disabled={!selectedFile}>
                <FileUp className="h-4 w-4" /> Upload Document
              </Button>
            </form>

            <div className="mt-6 border-t border-border pt-4">
              <h3 className="text-sm font-bold text-navy-700">Uploaded Documents ({documents.length})</h3>
              <ul className="mt-3 space-y-2">
                {documents.map((d) => (
                  <li key={d.id} className="flex items-center justify-between rounded-xl border border-border bg-surface px-3.5 py-2 text-xs">
                    <span className="truncate font-medium text-navy-700">{d.original_filename}</span>
                    <button
                      type="button"
                      onClick={() => handleDownload(d.id, d.original_filename)}
                      className="inline-flex items-center gap-1 font-semibold text-teal-600 hover:underline"
                    >
                      <Download className="h-3.5 w-3.5" /> Download
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>

        {/* Consultations List */}
        <Card className="p-6">
          <h2 className="font-heading text-xl font-bold text-navy-700">
            My Second Opinion Consultations ({consultations.length})
          </h2>
          <div className="mt-4 space-y-4">
            {consultations.length === 0 ? (
              <p className="text-sm text-ink-muted">No consultation requests submitted yet.</p>
            ) : (
              consultations.map((c) => (
                <div key={c.id} className="rounded-xl border border-border bg-surface p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-teal-600">Case #{c.id} · {c.specialty}</span>
                      <p className="text-sm font-bold text-navy-700">Specialist: {c.doctor_name}</p>
                    </div>
                    <Badge variant={c.status === "OPINION_ISSUED" ? "success" : "navy"}>
                      {c.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-ink">{c.chief_complaint}</p>
                  {c.opinions.map((op) => (
                    <div key={op.id} className="rounded-xl border border-emerald-200 bg-white p-4">
                      <p className="text-xs font-bold uppercase text-emerald-700">
                        Clinician Medical Opinion — {op.doctor_name}
                      </p>
                      <p className="mt-2 text-sm text-ink whitespace-pre-line">{op.opinion_summary}</p>
                      {op.recommendations && (
                        <p className="mt-2 text-xs text-ink-muted">
                          <strong>Recommendations:</strong> {op.recommendations}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}

export default function PatientPortalPage() {
  return (
    <Suspense fallback={<div className="container-corporate py-12 text-sm text-ink-muted">Loading patient portal...</div>}>
      <PatientPortalContent />
    </Suspense>
  );
}
