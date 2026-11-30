import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Schedule a healthcare consulting, NABH readiness, hospital management, or HealthTech consultation with AVP DigiCare.",
  alternates: { canonical: "/book-consultation" },
};

export default function BookConsultationPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Book Consultation" }]} />
      <section className="bg-navy-800 py-14 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            Schedule Discovery Session
          </Badge>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            Book a Consultation With AVP DigiCare
          </h1>
          <p className="mt-3 text-sm text-slate-200 sm:text-base">
            Select your service division, preferred date, and time slot. Requests are tracked from
            NEW through CONFIRMED and COMPLETED inside our operations console.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate max-w-3xl">
          <EnquiryForm
            mode="booking"
            sourcePage="/book-consultation"
            title="Consultation Booking Request"
            subtitle="Choose your preferred date and slot; our coordinator will send confirmation."
          />
        </div>
      </section>
    </div>
  );
}
