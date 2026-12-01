import type { Metadata } from "next";
import { Globe, Linkedin, Mail } from "lucide-react";
import { DivisionTemplate } from "@/components/sections/division-template";
import { HeroDepthFrame, TiltCard3D } from "@/components/ui/motion-primitives";
import { LEADERSHIP_TEAM, NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "IT Solutions & Healthcare Technology",
  description:
    "Hospital Management Systems (HMS), Hospital ERP, appointment & billing software, EMR/EHR integration, custom apps, AI automation, analytics, and cloud support — led by Manjunath K.",
  alternates: { canonical: "/it-solutions" },
};

export default function ItSolutionsPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const techHead = LEADERSHIP_TEAM[2];

  return (
    <DivisionTemplate division={NINE_SERVICES[4]}>
      <HeroDepthFrame>
        <div className="overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-card">
          <img
            src={`${basePath}/images/healthcare-tech.jpg`}
            alt="Modern healthcare technology and clinical workflow analytics setup"
            className="h-64 w-full rounded-xl object-cover sm:h-72"
          />
        </div>
      </HeroDepthFrame>

      {techHead && (
        <TiltCard3D intensity={4} className="group rounded-2xl border border-border bg-white p-7 shadow-card transition-shadow hover:border-teal-300 hover:shadow-card-hover">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-600">
            Division Leadership
          </p>
          <div className="mt-3 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-700 font-heading text-sm font-bold text-gold-300">
              {techHead.initials}
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-navy-700">{techHead.name}</h3>
              <p className="text-sm font-semibold text-teal-600">{techHead.role}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">{techHead.focus}</p>
          <div className="mt-5 flex flex-wrap gap-2.5 border-t border-border pt-4">
            {techHead.email && (
              <a
                href={`mailto:${techHead.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-navy-700 hover:border-teal-500"
              >
                <Mail className="h-3.5 w-3.5 text-teal-600" />
                {techHead.email}
              </a>
            )}
            {techHead.portfolioUrl && (
              <a
                href={techHead.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-navy-700 hover:border-teal-500"
              >
                <Globe className="h-3.5 w-3.5 text-teal-600" />
                Portfolio
              </a>
            )}
            {techHead.linkedinUrl && (
              <a
                href={techHead.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-navy-700 hover:border-teal-500"
              >
                <Linkedin className="h-3.5 w-3.5 text-teal-600" />
                LinkedIn
              </a>
            )}
          </div>
        </TiltCard3D>
      )}
    </DivisionTemplate>
  );
}
