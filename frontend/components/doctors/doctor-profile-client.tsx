"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CalendarCheck, ShieldAlert, ShieldCheck } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { DoctorPublic } from "@/types";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function DoctorProfileClient() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const [doctor, setDoctor] = useState<DoctorPublic | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    apiFetch<DoctorPublic>(`/doctors/${slug}`)
      .then((d) => setDoctor(d))
      .catch(() => setDoctor(null))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Find a Specialist", href: "/doctors" },
          { label: doctor?.full_name || "Doctor Profile" },
        ]}
      />

      <section className="bg-surface py-12">
        <div className="container-corporate max-w-4xl">
          <Link
            href="/doctors"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Specialist Directory
          </Link>

          {loading ? (
            <Card className="h-64 animate-pulse p-8" />
          ) : !doctor ? (
            <Card className="p-8 text-center">
              <h1 className="font-heading text-2xl font-bold text-navy-700">
                Specialist Profile Not Found
              </h1>
              <p className="mt-2 text-sm text-ink-muted">
                This profile may still be under credential verification or is unavailable.
              </p>
            </Card>
          ) : (
            <Card className="p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="teal">{doctor.specialty}</Badge>
                    <Badge variant="success">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Admin Verified Registration
                    </Badge>
                  </div>
                  <h1 className="mt-3 font-heading text-3xl font-extrabold text-navy-700">
                    {doctor.full_name}
                  </h1>
                  <p className="mt-1 text-base font-semibold text-teal-600">
                    {doctor.qualification}
                  </p>
                </div>

                <Link
                  href={`/portal/patient?doctorId=${doctor.id}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-600"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Request Second Opinion
                </Link>
              </div>

              <div className="mt-6 grid gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-3 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase text-ink-subtle">Medical Registration</p>
                  <p className="mt-1 font-semibold text-navy-700">{doctor.registration_number}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-ink-subtle">Council</p>
                  <p className="mt-1 font-semibold text-navy-700">{doctor.registration_council}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-ink-subtle">Languages / Mode</p>
                  <p className="mt-1 font-semibold text-navy-700">
                    {doctor.languages} · {doctor.consultation_mode}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h2 className="font-heading text-lg font-bold text-navy-700">Clinical Profile</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-muted">
                  {doctor.bio}
                </p>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <p>
                  Second opinions are provided independently by the verified practitioner after
                  reviewing uploaded medical records and informed consent. Not for emergencies.
                </p>
              </div>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
