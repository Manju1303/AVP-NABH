import type { Metadata } from "next";
import { DivisionTemplate } from "@/components/sections/division-template";
import { NINE_SERVICES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "IT Solutions & Healthcare Technology",
  description:
    "Hospital Management Systems (HMS), Hospital ERP, appointment & billing software, EMR/EHR integration, custom apps, AI automation, analytics, and cloud support.",
  alternates: { canonical: "/it-solutions" },
};

export default function ItSolutionsPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return (
    <DivisionTemplate division={NINE_SERVICES[4]}>
      <div className="overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-card">
        <img
          src={`${basePath}/images/healthcare-tech.jpg`}
          alt="Modern healthcare technology and clinical workflow analytics setup"
          className="h-64 w-full rounded-xl object-cover sm:h-72"
        />
      </div>
    </DivisionTemplate>
  );
}
