"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PageHeaderProps {
  kicker?: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageHeader({ kicker, title, description, children }: PageHeaderProps) {
  const reduce = useReducedMotion();

  return (
    <section className="border-b border-border bg-gradient-to-b from-brand-soft/45 to-white py-14 sm:py-18">
      <div className="container-corporate max-w-4xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {kicker && (
            <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">
              {kicker}
            </p>
          )}
          <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-subtle sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
