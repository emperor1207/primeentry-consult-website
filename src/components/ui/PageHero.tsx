import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

export interface Crumb { label: string; to?: string }

/** Consistent interior-page header with breadcrumb trail. */
export function PageHero({ eyebrow, title, intro, crumbs = [], children }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; crumbs?: Crumb[]; children?: ReactNode }) {
  return (
    <header className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <div className="pattern-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy via-navy to-navy-800" aria-hidden="true" />
      <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="container-x py-14 sm:py-20 lg:py-24">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/70">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden="true" size={14} />
                  {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="h-display max-w-4xl !text-white">{title}</h1>
        <div className="gold-rule mt-6" aria-hidden="true" />
        {intro && <p className="lead mt-6 max-w-2xl">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  );
}
