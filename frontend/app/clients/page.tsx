import type { Metadata } from "next";
import Link from "next/link";
import { Building2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { DRAFT_CLIENTS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Our Clients",
  description:
    "Provisional client portfolio of hospitals and healthcare institutions associated with AVP DigiCare Consulting Services.",
  alternates: { canonical: "/clients" },
};

export default function ClientsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Our Clients" }]} />
      <section className="bg-navy-800 py-14 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            Hospital Portfolio
          </Badge>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Healthcare Institutions &amp; Client References
          </h1>
          <p className="mt-3 text-sm text-slate-200 sm:text-base">
            Listed provisionally from our legacy company profile, subject to formal client
            permission and ongoing updates via our Admin Dashboard.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DRAFT_CLIENTS.map((c) => (
              <Card key={c.name} className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Building2 className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-navy-700">{c.name}</h2>
                <p className="mt-1 text-sm text-ink-muted">{c.city}</p>
                <p className="mt-3 text-xs text-ink-subtle">{c.note}</p>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/book-consultation"
              className="inline-flex rounded-xl bg-teal-500 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-600"
            >
              Partner With AVP DigiCare
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
