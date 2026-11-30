import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "teal" | "navy" | "gold" | "neutral" | "success" | "warning" | "danger";

const variantMap: Record<BadgeVariant, string> = {
  teal: "bg-teal-50 text-teal-700 border-teal-200",
  navy: "bg-navy-50 text-navy-700 border-navy-200",
  gold: "bg-gold-50 text-gold-700 border-gold-200",
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  danger: "bg-rose-50 text-rose-700 border-rose-200",
};

export function Badge({
  children,
  variant = "teal",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        variantMap[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
