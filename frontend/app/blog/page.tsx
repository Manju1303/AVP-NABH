import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SAMPLE_BLOG_POSTS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Healthcare Consulting & HealthTech Blog",
  description:
    "Articles and practical guides on NABH accreditation readiness, Hospital Management Systems (HMS), and telemedicine clinical governance.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <section className="bg-navy-800 py-14 text-white">
        <div className="container-corporate max-w-4xl">
          <Badge variant="gold" className="border-gold-400/40 bg-gold-400/15 text-gold-200">
            Insights &amp; Knowledge Base
          </Badge>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-white sm:text-4xl">
            AVP DigiCare Healthcare Insights
          </h1>
          <p className="mt-3 text-sm text-slate-200 sm:text-base">
            Practical governance notes on NABH quality systems, hospital digital transformation, and
            compliant patient care workflows.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-corporate grid gap-6 md:grid-cols-3">
          {SAMPLE_BLOG_POSTS.map((post) => (
            <Card key={post.slug} className="flex flex-col justify-between p-6 hover:shadow-card-hover">
              <div>
                <div className="flex items-center justify-between text-xs text-ink-subtle">
                  <Badge variant="teal">{post.category}</Badge>
                  <span>{post.read_time}</span>
                </div>
                <h2 className="mt-4 font-heading text-xl font-bold text-navy-700">{post.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{post.excerpt}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
                <span className="text-ink-subtle">{post.published_at}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-teal-600 hover:underline"
                >
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
