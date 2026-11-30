import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Linkedin, MapPin, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { LEADERSHIP_TEAM } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us & Leadership",
  description:
    "Learn about AVP DigiCare Consulting Services, led by Dr. X. Pooranachandran and Dr. Pushpalatha in Erode District, Tamil Nadu.",
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "About Us" }]} />

      <section className="border-b border-border bg-gradient-to-br from-teal-50/90 via-white to-sky-50/80 py-14 sm:py-16">
        <div className="container-corporate max-w-4xl">
          <Badge variant="teal">
            AVP DigiCare Consulting Services
          </Badge>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-800 sm:text-5xl">
            Bridging Clinical Quality, Hospital Operations &amp; Healthcare Technology
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            Healthcare Excellence. Technology. Better Patient Care. We partner with hospitals,
            clinics, diagnostic centres, and patients across Tamil Nadu and India.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-corporate grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-navy-700">Who We Are</h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              AVP DigiCare Consulting Services is a multidisciplinary healthcare consulting and
              technology organisation headquartered in Kavindapadi, Bhavani Taluk, Erode District,
              Tamil Nadu. Our roots in hospital quality advisory, NABH coordination, insurance desk
              operations, and clinical delivery guide how we design practical consulting roadmaps and
              modern hospital software.
            </p>
            <p className="text-sm leading-relaxed text-ink-muted">
              Rather than treating accreditation, hospital management, marketing, and IT as
              disconnected silos, we align people, standard operating procedures, digital workflows,
              and regulatory compliance around safer patient care.
            </p>
          </div>
          <Card className="bg-surface p-6 lg:col-span-5">
            <h3 className="font-heading text-lg font-bold text-navy-700">Headquarters &amp; Governance</h3>
            <div className="mt-4 space-y-3 text-sm text-ink-muted">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India</span>
              </p>
              <p>
                <strong className="text-navy-700">Provisional Email:</strong> avpdigicare@gmail.com
              </p>
              <p className="text-xs leading-relaxed">
                Business phone numbers are verified and configured centrally via Admin Business
                Settings so all public contact channels remain accurate.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container-corporate">
          <div className="max-w-2xl">
            <Badge variant="teal">Leadership Team</Badge>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-700">
              Guided by Experienced Healthcare Quality &amp; Operations Practitioners
            </h2>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {LEADERSHIP_TEAM.map((leader) => (
              <Card key={leader.name} className="p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-navy-700">{leader.name}</h3>
                    <p className="text-sm font-semibold text-teal-600">{leader.role}</p>
                  </div>
                  {leader.linkedinUrl && (
                    <a
                      href={leader.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-navy-700 hover:border-teal-500"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink">{leader.experienceSummary}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                  {leader.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-600"
            >
              Explore All 8 Business Divisions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-navy-700 hover:border-teal-500"
            >
              Schedule a Discussion
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
