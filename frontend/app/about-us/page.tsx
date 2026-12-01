import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { LeadershipCard } from "@/components/sections/leadership-card";
import {
  HeroDepthFrame,
  MotionReveal,
  StaggerGrid,
  StaggerItem,
  TiltCard3D,
} from "@/components/ui/motion-primitives";
import { LEADERSHIP_TEAM } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About AVP DigiCare Consulting Services — leadership, philosophy, mission, vision, and integrated healthcare consulting and technology approach.",
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div>
      <Breadcrumbs items={[{ label: "About Us" }]} />

      <PageHeader
        kicker="About AVP DigiCare Consulting Services"
        title="Your Complete Partner in Healthcare Excellence."
        description="Consulting. Empanelment. Technology. Specialist Medical Support — unified for hospitals, nursing homes, clinics, and diagnostic centres."
      />

      {/* Introduction & Image */}
      <section className="bg-surface py-16">
        <div className="container-corporate grid items-center gap-12 lg:grid-cols-12">
          <MotionReveal className="space-y-4 lg:col-span-6">
            <h2 className="font-heading text-2xl font-bold text-navy-700 sm:text-3xl">
              Integrated Healthcare Advisory &amp; Support
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              AVP DigiCare Consulting Services partners with healthcare organisations across
              accreditation, insurance empanelment, hospital management, operational support,
              digital transformation, and specialist second-opinion coordination.
            </p>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              Headquartered in Kavindapadi (Bhavani Taluk, Erode District, Tamil Nadu), we combine
              practical hospital floor understanding with structured compliance and modern software
              systems.
            </p>
            <div className="flex items-start gap-2.5 pt-2 text-sm text-navy-700">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>Kavindapadi, Bhavani Taluk, Erode District, Tamil Nadu, India</span>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-6">
            <HeroDepthFrame>
              <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                <img
                  src={`${basePath}/images/hospital-operations.jpg`}
                  alt="Hospital leadership office and clinical facility interior"
                  className="h-[280px] w-full object-cover sm:h-[340px]"
                />
              </div>
            </HeroDepthFrame>
          </MotionReveal>
        </div>
      </section>

      {/* Philosophy, Mission, Vision, Values */}
      <section className="border-y border-border bg-white py-16">
        <StaggerGrid className="container-corporate grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Business Philosophy",
              text: "Clinical quality, compliant administration, and usable technology must work together rather than in disconnected silos.",
            },
            {
              title: "Mission",
              text: "Equip hospitals and clinics with practical systems for patient safety, regulatory compliance, empanelment readiness, and sustainable growth.",
            },
            {
              title: "Vision",
              text: "Become a trusted multi-disciplinary partner enabling dependable healthcare operations and informed specialist medical clarity.",
            },
            {
              title: "Core Values",
              text: "Integrity in representation, clinical respect, patient confidentiality, practical execution, and continuous improvement.",
            },
          ].map((block) => (
            <StaggerItem key={block.title}>
              <TiltCard3D intensity={4} className="group rounded-2xl border border-border bg-surface/60 p-6 shadow-card transition-shadow hover:border-teal-300 hover:bg-white hover:shadow-card-hover">
                <div className="h-0.5 w-8 bg-gold-400" />
                <h3 className="mt-4 font-heading text-lg font-bold text-navy-700">{block.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{block.text}</p>
              </TiltCard3D>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Leadership */}
      <section className="bg-surface py-16">
        <div className="container-corporate">
          <MotionReveal className="max-w-2xl">
            <h2 className="font-heading text-3xl font-bold text-navy-700">Leadership</h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              Experienced hospital quality, administration, healthcare coordination, and technology leadership.
            </p>
          </MotionReveal>

          <StaggerGrid className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_TEAM.map((leader) => (
              <StaggerItem key={leader.name}>
                <LeadershipCard leader={leader} />
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Explore Our Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact#consultation"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-navy-700 hover:border-teal-500"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
