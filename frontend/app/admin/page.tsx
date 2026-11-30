"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  FileText,
  Lock,
  LogOut,
  Settings,
  ShieldAlert,
  Stethoscope,
  Users,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useApp } from "@/components/providers/app-provider";
import { LeadStatus } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select, Textarea } from "@/components/ui/input";

type AdminTab =
  | "overview"
  | "leads"
  | "bookings"
  | "assessments"
  | "hospitals"
  | "doctors"
  | "patients"
  | "consultations"
  | "it-requests"
  | "cms"
  | "notifications"
  | "users"
  | "settings"
  | "audit";

const STATUS_OPTIONS: LeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
];

export default function AdminDashboardPage() {
  const { user, token, logout, refreshSettings } = useApp();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [overview, setOverview] = useState<Record<string, number>>({});
  const [leads, setLeads] = useState<Array<Record<string, unknown>>>([]);
  const [bookings, setBookings] = useState<Array<Record<string, unknown>>>([]);
  const [assessments, setAssessments] = useState<Array<Record<string, unknown>>>([]);
  const [hospitals, setHospitals] = useState<Array<Record<string, unknown>>>([]);
  const [doctors, setDoctors] = useState<Array<Record<string, unknown>>>([]);
  const [patients, setPatients] = useState<Array<Record<string, unknown>>>([]);
  const [consultations, setConsultations] = useState<Array<Record<string, unknown>>>([]);
  const [itRequests, setItRequests] = useState<Array<Record<string, unknown>>>([]);
  const [testimonials, setTestimonials] = useState<Array<Record<string, unknown>>>([]);
  const [blogPosts, setBlogPosts] = useState<Array<Record<string, unknown>>>([]);
  const [notifications, setNotifications] = useState<Array<Record<string, unknown>>>([]);
  const [users, setUsers] = useState<Array<Record<string, unknown>>>([]);
  const [auditLogs, setAuditLogs] = useState<Array<Record<string, unknown>>>([]);
  const [siteSettings, setSiteSettings] = useState<Record<string, string>>({});

  // CMS & Settings state
  const [toast, setToast] = useState<string | null>(null);
  const [newTestAuthor, setNewTestAuthor] = useState("");
  const [newTestRole, setNewTestRole] = useState("");
  const [newTestOrg, setNewTestOrg] = useState("");
  const [newTestQuote, setNewTestQuote] = useState("");

  const [newBlogTitle, setNewBlogTitle] = useState("");
  const [newBlogSlug, setNewBlogSlug] = useState("");
  const [newBlogCategory, setNewBlogCategory] = useState("NABH Accreditation");
  const [newBlogExcerpt, setNewBlogExcerpt] = useState("");
  const [newBlogContent, setNewBlogContent] = useState("");

  const isAdmin =
    user && ["SUPER_ADMIN", "BUSINESS_ADMIN", "CONTENT_EDITOR"].includes(user.role);

  const loadAll = useCallback(async () => {
    if (!token || !isAdmin) return;
    try {
      const ov = await apiFetch<Record<string, number>>("/admin/overview", { token });
      setOverview(ov);

      if (user?.role !== "CONTENT_EDITOR") {
        const [l, b, a, h, d, p, c, it, n, s, aud] = await Promise.all([
          apiFetch<Array<Record<string, unknown>>>("/admin/leads", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/bookings", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/assessments", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/hospitals", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/doctors", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/patients", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/consultations", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/it-requests", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/notifications", { token }),
          apiFetch<Record<string, string>>("/admin/settings", { token }),
          apiFetch<Array<Record<string, unknown>>>("/admin/audit-logs", { token }),
        ]);
        setLeads(l);
        setBookings(b);
        setAssessments(a);
        setHospitals(h);
        setDoctors(d);
        setPatients(p);
        setConsultations(c);
        setItRequests(it);
        setNotifications(n);
        setSiteSettings(s);
        setAuditLogs(aud);
      }

      const [tRows, bRows] = await Promise.all([
        apiFetch<Array<Record<string, unknown>>>("/admin/testimonials", { token }),
        apiFetch<Array<Record<string, unknown>>>("/admin/blog", { token }),
      ]);
      setTestimonials(tRows);
      setBlogPosts(bRows);

      if (user?.role === "SUPER_ADMIN") {
        const uRows = await apiFetch<Array<Record<string, unknown>>>("/admin/users", { token });
        setUsers(uRows);
      }
    } catch {
      // handled gracefully
    }
  }, [token, isAdmin, user?.role]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (!user || !token) {
    return (
      <section className="bg-surface py-16">
        <div className="container-corporate max-w-md text-center">
          <Card className="p-8 space-y-4">
            <Lock className="mx-auto h-9 w-9 text-navy-700" />
            <h1 className="font-heading text-2xl font-bold text-navy-700">
              Protected Admin Console
            </h1>
            <p className="text-sm text-ink-muted">
              Sign in with an authorised administrator account to access leads, bookings, doctor
              verification, NABH assessments, CMS, and business settings.
            </p>
            <Link
              href="/login"
              className="inline-flex rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Sign In to Admin
            </Link>
          </Card>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="bg-surface py-16">
        <div className="container-corporate max-w-md text-center">
          <Card className="p-8">
            <ShieldAlert className="mx-auto h-9 w-9 text-rose-600" />
            <h1 className="mt-3 font-heading text-xl font-bold text-navy-700">Access Restricted</h1>
            <p className="mt-2 text-sm text-ink-muted">
              Role <strong>{user.role}</strong> does not have Admin Console permissions.
            </p>
          </Card>
        </div>
      </section>
    );
  }

  async function updateLeadStatus(id: number, status: string) {
    await apiFetch(`/admin/leads/${id}`, {
      method: "PATCH",
      token,
      body: JSON.stringify({ status }),
    });
    setToast(`Lead #${id} updated to ${status}`);
    await loadAll();
  }

  async function updateBookingStatus(id: number, status: string) {
    await apiFetch(`/admin/bookings/${id}`, {
      method: "PATCH",
      token,
      body: JSON.stringify({ status }),
    });
    setToast(`Booking #${id} updated to ${status}`);
    await loadAll();
  }

  async function updateItStatus(id: number, status: string) {
    await apiFetch(`/admin/it-requests/${id}`, {
      method: "PATCH",
      token,
      body: JSON.stringify({ status }),
    });
    setToast(`IT request #${id} updated to ${status}`);
    await loadAll();
  }

  async function verifyDoctor(id: number, verification_status: "APPROVED" | "REJECTED") {
    await apiFetch(`/admin/doctors/${id}/verify`, {
      method: "PATCH",
      token,
      body: JSON.stringify({ verification_status }),
    });
    setToast(`Doctor #${id} marked ${verification_status}`);
    await loadAll();
  }

  async function assignDoctor(consultationId: number, doctorId: number) {
    if (!doctorId) return;
    await apiFetch(`/admin/consultations/${consultationId}/assign`, {
      method: "PATCH",
      token,
      body: JSON.stringify({ doctor_id: doctorId, status: "ASSIGNED" }),
    });
    setToast(`Consultation #${consultationId} assigned.`);
    await loadAll();
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch("/admin/settings", {
      method: "PUT",
      token,
      body: JSON.stringify({ settings: siteSettings }),
    });
    await refreshSettings();
    setToast("Business settings saved and synced across website.");
  }

  async function createTestimonial(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch("/admin/testimonials", {
      method: "POST",
      token,
      body: JSON.stringify({
        author_name: newTestAuthor,
        role: newTestRole,
        organization: newTestOrg,
        quote: newTestQuote,
        is_verified: false,
      }),
    });
    setNewTestAuthor("");
    setNewTestRole("");
    setNewTestOrg("");
    setNewTestQuote("");
    setToast("Testimonial added (pending verification).");
    await loadAll();
  }

  async function toggleVerifyTestimonial(id: number, verified: boolean) {
    await apiFetch(`/admin/testimonials/${id}/verify?verified=${verified}`, {
      method: "PATCH",
      token,
    });
    setToast(`Testimonial #${id} verification updated.`);
    await loadAll();
  }

  async function createBlog(e: React.FormEvent) {
    e.preventDefault();
    await apiFetch("/admin/blog", {
      method: "POST",
      token,
      body: JSON.stringify({
        title: newBlogTitle,
        slug: newBlogSlug,
        category: newBlogCategory,
        excerpt: newBlogExcerpt,
        content: newBlogContent,
        author_name: user?.full_name || "AVP Editorial",
        is_published: true,
      }),
    });
    setNewBlogTitle("");
    setNewBlogSlug("");
    setNewBlogExcerpt("");
    setNewBlogContent("");
    setToast("Blog post published.");
    await loadAll();
  }

  async function updateUserRole(userId: number, roleName: string) {
    await apiFetch(`/admin/users/${userId}/role`, {
      method: "PATCH",
      token,
      body: JSON.stringify({ role_name: roleName }),
    });
    setToast(`User #${userId} role updated to ${roleName}`);
    await loadAll();
  }

  const tabs: { id: AdminTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "leads", label: `Leads (${leads.length})` },
    { id: "bookings", label: `Bookings (${bookings.length})` },
    { id: "assessments", label: `NABH (${assessments.length})` },
    { id: "hospitals", label: `Hospitals (${hospitals.length})` },
    { id: "doctors", label: `Doctors (${doctors.length})` },
    { id: "patients", label: `Patients (${patients.length})` },
    { id: "consultations", label: `Consultations (${consultations.length})` },
    { id: "it-requests", label: `IT Requests (${itRequests.length})` },
    { id: "cms", label: "Content & Blog" },
    { id: "notifications", label: "Notifications" },
    ...(user.role === "SUPER_ADMIN" ? [{ id: "users" as AdminTab, label: "Users & Roles" }] : []),
    { id: "settings", label: "Business Settings" },
    { id: "audit", label: "Audit Logs" },
  ];

  const approvedDoctors = doctors.filter((d) => d.verification_status === "APPROVED");

  return (
    <section className="bg-surface py-8">
      <div className="container-corporate space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy-800 p-6 text-white">
          <div>
            <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
              Role: {user.role}
            </Badge>
            <h1 className="mt-2 font-heading text-2xl font-bold text-white">
              AVP DigiCare Operations &amp; Governance Console
            </h1>
          </div>
          <Button type="button" variant="outline" onClick={logout}>
            <LogOut className="h-4 w-4" /> Sign Out
          </Button>
        </div>

        {toast && (
          <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {toast}
            </span>
            <button type="button" onClick={() => setToast(null)} className="text-xs font-bold">
              Dismiss
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                tab === t.id
                  ? "bg-navy-700 text-white shadow-sm"
                  : "border border-border bg-white text-ink hover:border-teal-500"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Overview KPIs */}
        {tab === "overview" && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Leads", val: overview.total_leads ?? 0, icon: Activity },
              { label: "New Enquiries", val: overview.new_enquiries ?? 0, icon: FileText },
              { label: "Consultation Requests", val: overview.consultation_requests ?? 0, icon: CalendarCheck },
              { label: "Confirmed Appointments", val: overview.confirmed_appointments ?? 0, icon: CheckCircle2 },
              { label: "NABH Submissions", val: overview.assessment_submissions ?? 0, icon: ClipboardCheck },
              { label: "Registered Doctors", val: overview.registered_doctors ?? 0, icon: Stethoscope },
              { label: "Patient Accounts", val: overview.patient_accounts ?? 0, icon: Users },
              { label: "IT Project Enquiries", val: overview.it_project_enquiries ?? 0, icon: Cpu },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <Card key={kpi.label} className="p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase text-ink-subtle">{kpi.label}</span>
                    <Icon className="h-4 w-4 text-teal-600" />
                  </div>
                  <p className="mt-2 font-heading text-3xl font-extrabold text-navy-700">{kpi.val}</p>
                </Card>
              );
            })}
          </div>
        )}

        {/* Leads */}
        {tab === "leads" && (
          <Card className="p-6 overflow-x-auto">
            <h2 className="font-heading text-lg font-bold text-navy-700 mb-4">Lead Management</h2>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-ink-subtle uppercase">
                  <th className="py-2 pr-3">Contact</th>
                  <th className="py-2 pr-3">Hospital / Location</th>
                  <th className="py-2 pr-3">Service</th>
                  <th className="py-2 pr-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l) => (
                  <tr key={String(l.id)} className="border-b border-border/60">
                    <td className="py-3 pr-3">
                      <p className="font-bold text-navy-700">{String(l.contact_person)}</p>
                      <p className="text-ink-subtle">{String(l.email)} · {String(l.phone)}</p>
                    </td>
                    <td className="py-3 pr-3">
                      <p>{String(l.hospital_name)}</p>
                      <p className="text-ink-subtle">{String(l.location)}</p>
                    </td>
                    <td className="py-3 pr-3">{String(l.required_service)}</td>
                    <td className="py-3 pr-3">
                      <Select
                        value={String(l.status)}
                        onChange={(e) => updateLeadStatus(Number(l.id), e.target.value)}
                        className="h-9 text-xs"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {/* Bookings */}
        {tab === "bookings" && (
          <Card className="p-6 overflow-x-auto">
            <h2 className="font-heading text-lg font-bold text-navy-700 mb-4">Appointment Management</h2>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-ink-subtle uppercase">
                  <th className="py-2 pr-3">Contact</th>
                  <th className="py-2 pr-3">Service</th>
                  <th className="py-2 pr-3">Schedule</th>
                  <th className="py-2 pr-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={String(b.id)} className="border-b border-border/60">
                    <td className="py-3 pr-3">
                      <p className="font-bold text-navy-700">{String(b.contact_person)}</p>
                      <p className="text-ink-subtle">{String(b.hospital_name)} · {String(b.email)}</p>
                    </td>
                    <td className="py-3 pr-3">{String(b.service_name)}</td>
                    <td className="py-3 pr-3">{String(b.preferred_date)} ({String(b.preferred_time)})</td>
                    <td className="py-3 pr-3">
                      <Select
                        value={String(b.status)}
                        onChange={(e) => updateBookingStatus(Number(b.id), e.target.value)}
                        className="h-9 text-xs"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </Select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {/* NABH Assessments */}
        {tab === "assessments" && (
          <Card className="p-6 overflow-x-auto">
            <h2 className="font-heading text-lg font-bold text-navy-700 mb-4">NABH Preliminary Assessments</h2>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-ink-subtle uppercase">
                  <th className="py-2 pr-3">Hospital</th>
                  <th className="py-2 pr-3">Programme</th>
                  <th className="py-2 pr-3">Score</th>
                  <th className="py-2 pr-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {assessments.map((a) => (
                  <tr key={String(a.id)} className="border-b border-border/60">
                    <td className="py-3 pr-3 font-semibold text-navy-700">
                      {String(a.hospital_name)} ({String(a.city)})
                    </td>
                    <td className="py-3 pr-3">{String(a.programme_name)}</td>
                    <td className="py-3 pr-3 font-bold">{String(a.overall_score)}% ({String(a.readiness_band)})</td>
                    <td className="py-3 pr-3"><Badge variant="teal">{String(a.status)}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {/* Hospitals */}
        {tab === "hospitals" && (
          <Card className="p-6 overflow-x-auto">
            <h2 className="font-heading text-lg font-bold text-navy-700 mb-4">Registered Hospitals</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {hospitals.map((h) => (
                <div key={String(h.id)} className="rounded-xl border border-border bg-surface p-4 text-xs">
                  <div className="flex items-center gap-2 font-bold text-navy-700">
                    <Building2 className="h-4 w-4 text-teal-600" /> {String(h.name)}
                  </div>
                  <p className="mt-1 text-ink-muted">
                    {String(h.facility_type)} · {String(h.bed_count)} Beds · {String(h.city)}
                  </p>
                  <p className="mt-1 text-ink-subtle">
                    {String(h.contact_person)} · {String(h.contact_email)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Doctors Verification */}
        {tab === "doctors" && (
          <Card className="p-6 space-y-4">
            <h2 className="font-heading text-lg font-bold text-navy-700">
              Doctor Credential Verification &amp; Directory Activation
            </h2>
            {doctors.length === 0 ? (
              <p className="text-sm text-ink-muted">No doctors registered yet.</p>
            ) : (
              doctors.map((d) => (
                <div key={String(d.id)} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4 text-xs">
                  <div>
                    <p className="text-sm font-bold text-navy-700">
                      {String(d.full_name)} — {String(d.specialty)}
                    </p>
                    <p className="text-ink-muted">
                      {String(d.qualification)} · Reg: {String(d.registration_number)} ({String(d.registration_council)})
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={d.verification_status === "APPROVED" ? "success" : "warning"}>
                      {String(d.verification_status)}
                    </Badge>
                    <Button type="button" size="sm" onClick={() => verifyDoctor(Number(d.id), "APPROVED")}>
                      Approve
                    </Button>
                    <Button type="button" size="sm" variant="outline" onClick={() => verifyDoctor(Number(d.id), "REJECTED")}>
                      Reject
                    </Button>
                  </div>
                </div>
              ))
            )}
          </Card>
        )}

        {/* Patients */}
        {tab === "patients" && (
          <Card className="p-6">
            <h2 className="font-heading text-lg font-bold text-navy-700 mb-4">Patient Accounts</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {patients.map((p) => (
                <div key={String(p.id)} className="rounded-xl border border-border bg-surface p-4 text-xs">
                  <p className="font-bold text-navy-700">{String(p.full_name)}</p>
                  <p className="text-ink-muted">{String(p.email)}</p>
                  <p className="mt-1 text-ink-subtle">
                    Consents Logged: {String(p.consent_count)} · Private Docs: {String(p.document_count)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Medical Consultations */}
        {tab === "consultations" && (
          <Card className="p-6 space-y-4">
            <h2 className="font-heading text-lg font-bold text-navy-700">
              Second Opinion Consultations Assignment
            </h2>
            {consultations.map((c) => (
              <div key={String(c.id)} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4 text-xs">
                <div>
                  <p className="font-bold text-navy-700">
                    Case #{String(c.id)} — {String(c.patient_name)} ({String(c.specialty)})
                  </p>
                  <p className="text-ink-muted">
                    Assigned: {String(c.doctor_name)} · Status: {String(c.status)}
                  </p>
                </div>
                <Select
                  value={String(c.doctor_id || "")}
                  onChange={(e) => assignDoctor(Number(c.id), Number(e.target.value))}
                  className="h-9 w-64 text-xs"
                >
                  <option value="">Assign Verified Specialist...</option>
                  {approvedDoctors.map((d) => (
                    <option key={String(d.id)} value={String(d.id)}>
                      {String(d.full_name)} ({String(d.specialty)})
                    </option>
                  ))}
                </Select>
              </div>
            ))}
          </Card>
        )}

        {/* IT Requests */}
        {tab === "it-requests" && (
          <Card className="p-6 space-y-3">
            <h2 className="font-heading text-lg font-bold text-navy-700">IT Service Requests</h2>
            {itRequests.map((r) => (
              <div key={String(r.id)} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 text-xs">
                <div>
                  <p className="font-bold text-navy-700">
                    {String(r.organization_name)} — {String(r.solution_category)}
                  </p>
                  <p className="text-ink-muted">{String(r.contact_name)} · {String(r.email)} · {String(r.requirements)}</p>
                </div>
                <Select
                  value={String(r.status)}
                  onChange={(e) => updateItStatus(Number(r.id), e.target.value)}
                  className="h-9 w-40 text-xs"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </Select>
              </div>
            ))}
          </Card>
        )}

        {/* CMS: Testimonials & Blog */}
        {tab === "cms" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-navy-700">Testimonials Verification</h2>
              <form onSubmit={createTestimonial} className="space-y-3">
                <Input required placeholder="Author Name" value={newTestAuthor} onChange={(e) => setNewTestAuthor(e.target.value)} />
                <div className="grid grid-cols-2 gap-2">
                  <Input required placeholder="Role" value={newTestRole} onChange={(e) => setNewTestRole(e.target.value)} />
                  <Input required placeholder="Hospital / Org" value={newTestOrg} onChange={(e) => setNewTestOrg(e.target.value)} />
                </div>
                <Textarea required rows={2} placeholder="Verified client quote..." value={newTestQuote} onChange={(e) => setNewTestQuote(e.target.value)} />
                <Button type="submit" size="sm">Add Testimonial</Button>
              </form>
              <div className="space-y-2 border-t border-border pt-3">
                {testimonials.map((t) => (
                  <div key={String(t.id)} className="flex items-center justify-between rounded-lg border border-border bg-surface p-3 text-xs">
                    <div>
                      <p className="font-bold text-navy-700">{String(t.author_name)} ({String(t.organization)})</p>
                      <p className="text-ink-muted">{String(t.quote)}</p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      variant={t.is_verified ? "outline" : "primary"}
                      onClick={() => toggleVerifyTestimonial(Number(t.id), !Boolean(t.is_verified))}
                    >
                      {t.is_verified ? "Unverify" : "Verify & Publish"}
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-navy-700">Publish Blog Article</h2>
              <form onSubmit={createBlog} className="space-y-3">
                <Input required placeholder="Article Title" value={newBlogTitle} onChange={(e) => setNewBlogTitle(e.target.value)} />
                <div className="grid grid-cols-2 gap-2">
                  <Input required placeholder="url-slug" value={newBlogSlug} onChange={(e) => setNewBlogSlug(e.target.value)} />
                  <Input required placeholder="Category" value={newBlogCategory} onChange={(e) => setNewBlogCategory(e.target.value)} />
                </div>
                <Input required placeholder="Short SEO Excerpt" value={newBlogExcerpt} onChange={(e) => setNewBlogExcerpt(e.target.value)} />
                <Textarea required rows={4} placeholder="Full article content..." value={newBlogContent} onChange={(e) => setNewBlogContent(e.target.value)} />
                <Button type="submit" size="sm">Publish Article</Button>
              </form>
              <div className="border-t border-border pt-3 text-xs space-y-1">
                {blogPosts.map((b) => (
                  <p key={String(b.id)} className="text-navy-700 font-medium">• {String(b.title)} ({String(b.category)})</p>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Notifications */}
        {tab === "notifications" && (
          <Card className="p-6 space-y-2">
            <h2 className="font-heading text-lg font-bold text-navy-700 mb-3">Email &amp; System Notifications</h2>
            {notifications.map((n) => (
              <div key={String(n.id)} className="flex justify-between rounded-lg border border-border bg-surface p-3 text-xs">
                <span><strong>{String(n.subject)}</strong> → {String(n.recipient)}</span>
                <Badge variant="neutral">{String(n.status)}</Badge>
              </div>
            ))}
          </Card>
        )}

        {/* Users (SUPER_ADMIN) */}
        {tab === "users" && user.role === "SUPER_ADMIN" && (
          <Card className="p-6 space-y-3">
            <h2 className="font-heading text-lg font-bold text-navy-700">User &amp; RBAC Management</h2>
            {users.map((u) => (
              <div key={String(u.id)} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-3 text-xs">
                <div>
                  <p className="font-bold text-navy-700">{String(u.full_name)}</p>
                  <p className="text-ink-muted">{String(u.email)}</p>
                </div>
                <Select
                  value={String(u.role)}
                  onChange={(e) => updateUserRole(Number(u.id), e.target.value)}
                  className="h-9 w-48 text-xs"
                >
                  {["SUPER_ADMIN", "BUSINESS_ADMIN", "DOCTOR", "PATIENT", "CONTENT_EDITOR"].map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </Select>
              </div>
            ))}
          </Card>
        )}

        {/* Business Settings */}
        {tab === "settings" && (
          <Card className="p-6">
            <div className="flex items-center gap-2 text-navy-700">
              <Settings className="h-5 w-5 text-teal-600" />
              <h2 className="font-heading text-lg font-bold">
                Configurable Business Contact &amp; Compliance Settings
              </h2>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Update verified business telephone numbers, WhatsApp number, email, office address,
              and telemedicine/payment feature flags without modifying source code.
            </p>
            <form onSubmit={saveSettings} className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                { key: "business_name", label: "Business Name" },
                { key: "brand_name", label: "Brand Name" },
                { key: "tagline", label: "Tagline" },
                { key: "contact_email", label: "Business Email" },
                { key: "primary_phone", label: "Primary Contact Phone (leave blank until verified)" },
                { key: "secondary_phone", label: "Secondary Phone (optional)" },
                { key: "whatsapp_number", label: "WhatsApp Business Number (with country code)" },
                { key: "office_address", label: "Office Address" },
                { key: "phone_verified", label: "Phone Verified (true / false)" },
                { key: "telemedicine_enabled", label: "Live Teleconsultation Enabled (true / false)" },
                { key: "payments_enabled", label: "Razorpay Payments Enabled (true / false)" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-1 block text-xs font-semibold uppercase text-navy-700">
                    {field.label}
                  </label>
                  <Input
                    value={siteSettings[field.key] ?? ""}
                    onChange={(e) =>
                      setSiteSettings((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                  />
                </div>
              ))}
              <div className="sm:col-span-2 pt-2">
                <Button type="submit" size="lg">Save Business Settings</Button>
              </div>
            </form>
          </Card>
        )}

        {/* Audit Logs */}
        {tab === "audit" && (
          <Card className="p-6 overflow-x-auto">
            <h2 className="font-heading text-lg font-bold text-navy-700 mb-3">Security &amp; Clinical Audit Logs</h2>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border text-ink-subtle uppercase">
                  <th className="py-2 pr-3">Time</th>
                  <th className="py-2 pr-3">Action</th>
                  <th className="py-2 pr-3">Resource</th>
                  <th className="py-2 pr-3">Details</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((a) => (
                  <tr key={String(a.id)} className="border-b border-border/60">
                    <td className="py-2 pr-3 text-ink-subtle">{String(a.created_at).slice(0, 19)}</td>
                    <td className="py-2 pr-3 font-bold text-navy-700">{String(a.action)}</td>
                    <td className="py-2 pr-3">{String(a.resource_type)} #{String(a.resource_id)}</td>
                    <td className="py-2 pr-3 text-ink-muted">{String(a.details)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </section>
  );
}
