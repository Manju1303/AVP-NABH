import { Check, Globe, Linkedin, Mail } from "lucide-react";
import { LeadershipMember } from "@/types";

export function LeadershipCard({ leader }: { leader: LeadershipMember }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-border bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/45 hover:shadow-card-hover">
      <div>
        <div className="flex items-start gap-4">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-brand-teal/20 bg-brand-soft font-heading text-base font-extrabold text-brand-deep">
            {leader.initials}
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold text-ink">{leader.name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-brand-teal">{leader.role}</p>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-ink-subtle">{leader.bio}</p>

        <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm text-ink">
          {leader.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      {(leader.linkedinUrl || leader.portfolioUrl || leader.email) && (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
          {leader.linkedinUrl && (
            <a
              href={leader.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-brand-warm px-3 py-1.5 text-xs font-semibold text-brand-deep transition-colors hover:border-brand-teal hover:bg-brand-soft/60"
            >
              <Linkedin className="h-3.5 w-3.5 text-brand-teal" />
              LinkedIn
            </a>
          )}
          {leader.portfolioUrl && (
            <a
              href={leader.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-brand-warm px-3 py-1.5 text-xs font-semibold text-brand-deep transition-colors hover:border-brand-teal hover:bg-brand-soft/60"
            >
              <Globe className="h-3.5 w-3.5 text-brand-teal" />
              Portfolio
            </a>
          )}
          {leader.email && (
            <a
              href={`mailto:${leader.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-brand-warm px-3 py-1.5 text-xs font-semibold text-brand-deep transition-colors hover:border-brand-teal hover:bg-brand-soft/60"
            >
              <Mail className="h-3.5 w-3.5 text-brand-teal" />
              Email
            </a>
          )}
        </div>
      )}
    </article>
  );
}
