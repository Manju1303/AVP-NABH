import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "/" },
      ...items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: item.label,
        ...(item.href ? { item: item.href } : {}),
      })),
    ],
  };

  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-brand-warm py-3 text-xs text-ink-subtle">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container-corporate flex flex-wrap items-center gap-1.5">
        <Link href="/" className="font-medium transition-colors hover:text-brand-deep">
          Home
        </Link>
        {items.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-ink-subtle/70" />
            {item.href ? (
              <Link href={item.href} className="font-medium transition-colors hover:text-brand-deep">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-brand-deep">{item.label}</span>
            )}
          </span>
        ))}
      </div>
    </nav>
  );
}
