import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-surface py-24">
      <div className="container-corporate max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-deep">
          AVP DigiCare Consulting Services
        </p>
        <h1 className="mt-3 font-heading text-4xl font-extrabold text-ink">
          Page Moved or Unavailable
        </h1>
        <p className="mt-4 text-base text-ink-secondary">
          This route has been consolidated into our streamlined website structure. Explore our
          primary services and consulting divisions below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-deep px-5 py-3 text-sm font-semibold text-white hover:bg-brand-teal"
          >
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-brand-teal"
          >
            Explore Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-brand-teal"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
