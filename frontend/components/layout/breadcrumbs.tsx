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
    <nav aria-label="Breadcrumb" className="border-b border-border bg-white py-3 text-xs text-ink-muted">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container-corporate flex flex-wrap items-center gap-1.5">
        <Link href="/" className="font-medium hover:text-teal-600">
          Home
        </Link>
        {items.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-ink-subtle" />
            {item.href ? (
              <Link href={item.href} className="font-medium hover:text-teal-600">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-navy-700">{item.label}</span>
            )}
          </span>
        ))}
      </div>
    </nav>
  );
}
