"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Download, LogOut, ShieldCheck, Stethoscope } from "lucide-react";
import { apiFetch, getApiBaseUrl } from "@/lib/api";
import { useApp } from "@/components/providers/app-provider";
import { MEDICAL_SPECIALTIES } from "@/lib/site-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/input";

interface DoctorCase {
  id: number;
  patient_name: string;
  specialty: string;
  preferred_date: string | null;
  status: string;
  chief_complaint: string;
  clinical_questions: string;
  documents: { id: number; original_filename: string }[];
  opinions: { id: number; opinion_summary: string; recommendations: string; issued_at: string }[];
}

export default function DoctorPortalPage() {
  const { user, token, logout } = useApp();
  const [verificationStatus, setVerificationStatus] = useState<string>("NOT_SUBMITTED");
  const [cases, setCases] = useState<DoctorCase[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  // Onboarding form
  const [fullName, setFullName] = useState("");
  const [qualification, setQualification] = useState("");
  const [specialty, setSpecialty] = useState(MEDICAL_SPECIALTIES[0]);
  const [regNo, setRegNo] = useState("");
  const [council, setCouncil] = useState("Tamil Nadu Medical Council");
  const [expYears, setExpYears] = useState("");
  const [languages, setLanguages] = useState("English, Tamil");
  const [bio, setBio] = useState("");
  const [credRef, setCredRef] = useState("");

  // Opinion draft per consultation
  const [opinionMap, setOpinionMap] = useState<Record<number, { summary: string; rec: string }>>({});

  const loadDoctorData = useCallback(async () => {
    if (!token) return;
    try {
      const prof = await apiFetch<{ profile: Record<string, unknown> | null }>("/medical/doctor/profile", { token });
      if (prof.profile) {
        const p = prof.profile;
        setVerificationStatus(String(p.verification_status || "PENDING"));
        setFullName(String(p.full_name || ""));
        setQualification(String(p.qualification || ""));
        setSpecialty(String(p.specialty || MEDICAL_SPECIALTIES[0]));
        setRegNo(String(p.registration_number || ""));
        setCouncil(String(p.registration_council || ""));
        setBio(String(p.bio || ""));
        setLanguages(String(p.languages || "English, Tamil"));
      }
      const list = await apiFetch<DoctorCase[]>("/medical/doctor/consultations", { token });
      setCases(list);
    } catch {
      // ignore
    }
  }, [token]);

  useEffect(() => {
    loadDoctorData();
  }, [loadDoctorData]);

  if (!user || !token) {
    return (
      <section className="bg-surface py-16">
        <div className="container-corporate max-w-lg text-center">
          <Card className="p-8 space-y-4">
            <Stethoscope className="mx-auto h-9 w-9 text-teal-600" />
            <h1 className="font-heading text-2xl font-bold text-navy-700">Specialist Doctor Portal</h1>
            <p className="text-sm text-ink-muted">
              Sign in or register as a Doctor to submit medical council credentials for admin
              verification and manage assigned second-opinion consultations.
            </p>
            <div className="flex justify-center gap-3">
              <Link href="/login" className="rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white">
                Sign In
              </Link>
              <Link href="/register" className="rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-navy-700">
                Register as Doctor
              </Link>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  if (user.role !== "DOCTOR") {
    return (
      <section className="bg-surface py-16">
        <div className="container-corporate max-w-lg text-center">
          <Card className="p-8">
            <h1 className="font-heading text-xl font-bold text-navy-700">Signed in as {user.role}</h1>
            <p className="mt-2 text-sm text-ink-muted">Doctor role required for specialist portal.</p>
          </Card>
        </div>
      </section>
    );
  }

  async function handleOnboard(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setErr(null);
    try {
      const res = await apiFetch<{ verification_status: string }>("/medical/doctor/onboard", {
        method: "POST",
        token,
        body: JSON.stringify({
          full_name: fullName || user?.full_name,
          qualification,
          specialty,
          registration_number: regNo,
          registration_council: council,
          experience_years: expYears ? Number(expYears) : null,
          bio,
          languages,
          consultation_mode: "Written Second Opinion",
          credential_reference: credRef,
        }),
      });
      setVerificationStatus(res.verification_status);
      setMsg("Credentials submitted for Administrator verification.");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to submit credentials.");
    }
  }

  async function handleIssueOpinion(caseId: number) {
    const draft = opinionMap[caseId];
    if (!draft?.summary?.trim()) return;
    setMsg(null);
    setErr(null);
    try {
      await apiFetch(`/medical/doctor/consultations/${caseId}/opinion`, {
        method: "POST",
        token,
        body: JSON.stringify({
          opinion_summary: draft.summary,
          recommendations: draft.rec || "",
        }),
      });
      setMsg(`Medical opinion issued for Case #${caseId}.`);
      await loadDoctorData();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not submit opinion.");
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
            <Badge variant={verificationStatus === "APPROVED" ? "success" : "gold"}>
              <ShieldCheck className="h-3.5 w-3.5" /> Status: {verificationStatus}
            </Badge>
            <h1 className="mt-2 font-heading text-2xl font-bold text-white">
              Specialist Doctor Portal — {user.full_name}
            </h1>
          </div>
          <Button type="button" variant="outline" onClick={logout}>
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>

        {msg && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {msg}
          </div>
        )}
        {err && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">{err}</div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="p-6 lg:col-span-5">
            <h2 className="font-heading text-lg font-bold text-navy-700">
              Medical Credentials &amp; Profile Verification
            </h2>
            <form onSubmit={handleOnboard} className="mt-4 space-y-3">
              <Input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Dr. Full Name" />
              <Input required value={qualification} onChange={(e) => setQualification(e.target.value)} placeholder="Qualification (e.g. MBBS, MD)" />
              <Select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
                {MEDICAL_SPECIALTIES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </Select>
              <Input required value={regNo} onChange={(e) => setRegNo(e.target.value)} placeholder="Medical Registration Number *" />
              <Input required value={council} onChange={(e) => setCouncil(e.target.value)} placeholder="Medical Council *" />
              <div className="grid grid-cols-2 gap-3">
                <Input type="number" min={0} value={expYears} onChange={(e) => setExpYears(e.target.value)} placeholder="Years Exp." />
                <Input value={languages} onChange={(e) => setLanguages(e.target.value)} placeholder="Languages" />
              </div>
              <Input required value={credRef} onChange={(e) => setCredRef(e.target.value)} placeholder="Registration Certificate Reference *" />
              <Textarea required rows={3} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Clinical experience summary..." />
              <Button type="submit" className="w-full">
                Submit for Admin Verification
              </Button>
            </form>
          </Card>

          <Card className="p-6 lg:col-span-7">
            <h2 className="font-heading text-lg font-bold text-navy-700">
              Assigned Second Opinion Cases ({cases.length})
            </h2>
            {verificationStatus !== "APPROVED" ? (
              <p className="mt-3 text-sm text-ink-muted">
                Your specialist profile must be verified (APPROVED) by an AVP DigiCare Administrator
                before assigned patient cases are accessible.
              </p>
            ) : cases.length === 0 ? (
              <p className="mt-3 text-sm text-ink-muted">No second-opinion cases assigned yet.</p>
            ) : (
              <div className="mt-4 space-y-4">
                {cases.map((c) => (
                  <div key={c.id} className="rounded-xl border border-border bg-surface p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-navy-700">
                        Case #{c.id} — {c.patient_name}
                      </span>
                      <Badge variant="teal">{c.status}</Badge>
                    </div>
                    <p className="text-sm text-ink">{c.chief_complaint}</p>
                    {c.clinical_questions && (
                      <p className="text-xs text-ink-muted">
                        <strong>Patient Questions:</strong> {c.clinical_questions}
                      </p>
                    )}

                    {c.documents.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {c.documents.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => handleDownload(d.id, d.original_filename)}
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-white px-3 py-1 text-xs font-semibold text-teal-700 hover:border-teal-500"
                          >
                            <Download className="h-3 w-3" /> {d.original_filename}
                          </button>
                        ))}
                      </div>
                    )}

                    {c.opinions.length > 0 ? (
                      <div className="rounded-lg border border-emerald-200 bg-white p-3 text-xs text-emerald-900">
                        <strong>Opinion Issued:</strong> {c.opinions[0].opinion_summary}
                      </div>
                    ) : (
                      <div className="space-y-2 border-t border-border pt-3">
                        <Textarea
                          rows={3}
                          placeholder="Enter independent clinician medical opinion..."
                          value={opinionMap[c.id]?.summary || ""}
                          onChange={(e) =>
                            setOpinionMap((prev) => ({
                              ...prev,
                              [c.id]: { summary: e.target.value, rec: prev[c.id]?.rec || "" },
                            }))
                          }
                        />
                        <Input
                          placeholder="Follow-up recommendations (optional)"
                          value={opinionMap[c.id]?.rec || ""}
                          onChange={(e) =>
                            setOpinionMap((prev) => ({
                              ...prev,
                              [c.id]: { summary: prev[c.id]?.summary || "", rec: e.target.value },
                            }))
                          }
                        />
                        <Button type="button" size="sm" onClick={() => handleIssueOpinion(c.id)}>
                          Issue Clinician Opinion
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
