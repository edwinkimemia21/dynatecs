import Link from "next/link";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <div className="border-b border-slate-200 bg-slate-50">
      <div className="container">
        <nav aria-label="Breadcrumb" className="flex min-h-[44px] flex-wrap items-center gap-1.5 py-2.5 text-xs text-slate-500 sm:text-sm">
          {items.map((item, i) => (
            <span key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-slate-300" aria-hidden>/</span>}
              {item.href ? (
                <Link href={item.href} className="transition-colors hover:text-brand">{item.label}</Link>
              ) : (
                <span className="font-semibold text-steel" aria-current="page">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}
