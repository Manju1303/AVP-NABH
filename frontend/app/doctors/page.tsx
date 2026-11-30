"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, ShieldCheck, Stethoscope, ArrowRight } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { MEDICAL_SPECIALTIES } from "@/lib/site-data";
import { DoctorPublic } from "@/types";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";

function DoctorsDirectoryContent() {
  const searchParams = useSearchParams();
  const initialSpec = searchParams.get("specialty") || "";
  const [specialty, setSpecialty] = useState(initialSpec);
  const [query, setQuery] = useState("");
  const [doctors, setDoctors] = useState<DoctorPublic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (specialty) params.set("specialty", specialty);
    if (query.trim()) params.set("q", query.trim());
    apiFetch<DoctorPublic[]>(`/doctors?${params.toString()}`)
      .then((rows) => setDoctors(rows))
      .catch(() => setDoctors([]))
      .finally(() => setLoading(false));
  }, [specialty, query]);

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Second Opinion", href: "/second-opinion" },
          { label: "Find a Specialist" },
        ]}
      />

      <section className="bg-navy-800 py-14 text-white">
        <div className="container-corporate">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            Verified Specialist Directory
          </Badge>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Find a Verified Medical Specialist
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-200 sm:text-base">
            Only registered medical practitioners verified by AVP DigiCare administrators appear in
            this public directory.
          </p>
        </div>
      </section>

      <section className="bg-surface py-12">
        <div className="container-corporate space-y-8">
          <Card className="p-5">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="relative md:col-span-2">
                <Search className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-ink-subtle" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by doctor name, qualification, or language..."
                  className="pl-10"
                />
              </div>
              <Select value={specialty} onChange={(e) => setSpecialty(e.target.value)}>
                <option value="">All Specialties</option>
                {MEDICAL_SPECIALTIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>
          </Card>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="h-52 animate-pulse bg-white p-6" />
              ))}
            </div>
          ) : doctors.length === 0 ? (
            <Card className="p-10 text-center">
              <Stethoscope className="mx-auto h-10 w-10 text-teal-600" />
              <h2 className="mt-3 font-heading text-xl font-bold text-navy-700">
                No Verified Specialists Match Your Filter Yet
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-sm text-ink-muted">
                Specialist onboarding requires credential &amp; medical registration verification
                before public listing. Doctors can register via the Doctor Portal for admin review,
                or patients can submit a request via the Patient Portal.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/portal/doctor"
                  className="rounded-xl bg-navy-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Doctor Registration Portal
                </Link>
                <Link
                  href="/portal/patient"
                  className="rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-navy-700 hover:border-teal-500"
                >
                  Patient Portal
                </Link>
              </div>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {doctors.map((doc) => (
                <Card key={doc.id} className="flex flex-col justify-between p-6 hover:shadow-card-hover">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Badge variant="teal">{doc.specialty}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <ShieldCheck className="h-3.5 w-3.5" /> Verified
                      </span>
                    </div>
                    <h2 className="mt-3 font-heading text-xl font-bold text-navy-700">
                      {doc.full_name}
                    </h2>
                    <p className="text-xs font-semibold text-teal-600">{doc.qualification}</p>
                    <p className="mt-2 text-xs text-ink-subtle">
                      Reg: {doc.registration_number} ({doc.registration_council})
                    </p>
                    <p className="mt-3 line-clamp-3 text-sm text-ink-muted">{doc.bio}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="text-xs text-ink-subtle">{doc.languages}</span>
                    <Link
                      href={`/doctors/${doc.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
                    >
                      View Profile <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<div className="container-corporate py-12 text-sm text-ink-muted">Loading specialist directory...</div>}>
      <DoctorsDirectoryContent />
    </Suspense>
  );
}
