import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SAMPLE_BLOG_POSTS } from "@/lib/site-data";

export async function generateStaticParams() {
  return SAMPLE_BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = SAMPLE_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = SAMPLE_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />
      <section className="bg-surface py-12">
        <div className="container-corporate max-w-3xl">
          <Link
            href="/blog"
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Insights
          </Link>
          <Card className="p-8">
            <Badge variant="teal">{post.category}</Badge>
            <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy-700">
              {post.title}
            </h1>
            <p className="mt-2 text-xs text-ink-subtle">
              By {post.author_name} · {post.published_at} · {post.read_time}
            </p>
            <div className="mt-6 whitespace-pre-line text-sm leading-relaxed text-ink">
              {post.content}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
