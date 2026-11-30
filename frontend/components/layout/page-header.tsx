import React from "react";
import { Badge } from "@/components/ui/badge";

interface PageHeaderProps {
  badge?: React.ReactNode;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHeader({ badge, title, description, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-teal-50/90 via-white to-sky-50/80 py-14 sm:py-16">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-corporate relative z-10 max-w-4xl">
        {badge && <Badge variant="teal">{badge}</Badge>}
        <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy-800 sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {description}
        </p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
