import { Check, Globe, Linkedin, Mail } from "lucide-react";
import { LeadershipMember } from "@/types";
import { TiltCard3D } from "@/components/ui/motion-primitives";

export function LeadershipCard({ leader }: { leader: LeadershipMember }) {
  return (
    <TiltCard3D className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-7 shadow-card transition-shadow duration-300 hover:border-teal-300 hover:shadow-card-hover">
      <div>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-700 font-heading text-sm font-bold text-gold-300 shadow-sm">
            {leader.initials}
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold text-navy-700">{leader.name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-teal-600">{leader.role}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-muted">{leader.focus}</p>

        <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-ink">
          {leader.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {(leader.linkedinUrl || leader.portfolioUrl || leader.email) && (
        <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
          {leader.linkedinUrl && (
            <a
              href={leader.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-navy-700 transition-colors hover:border-teal-500"
            >
              <Linkedin className="h-3.5 w-3.5 text-teal-600" />
              LinkedIn
            </a>
          )}
          {leader.portfolioUrl && (
            <a
              href={leader.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-navy-700 transition-colors hover:border-teal-500"
            >
              <Globe className="h-3.5 w-3.5 text-teal-600" />
              Portfolio
            </a>
          )}
          {leader.email && (
            <a
              href={`mailto:${leader.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-navy-700 transition-colors hover:border-teal-500"
            >
              <Mail className="h-3.5 w-3.5 text-teal-600" />
              Email
            </a>
          )}
        </div>
      )}
    </TiltCard3D>
  );
}
