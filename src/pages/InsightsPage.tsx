import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { WarningNotice } from '../components/ui/Notice';
import { CtaBand } from '../components/ui/CtaBand';
import { postCategories, posts } from '../data/posts';
import { cn } from '../lib/cn';
import { usePageSeo } from '../hooks/usePageSeo';

export default function InsightsPage() {
  usePageSeo('/insights');
  const [cat, setCat] = useState<string>('All');
  const shown = cat === 'All' ? posts : posts.filter((p) => p.category === cat);
  return (
    <>
      <PageHero crumbs={[{ label: 'Insights' }]} eyebrow="Insights" title="Practical thinking on plans, projections and documentation" intro="Editorial articles on business planning, financial modeling, documentation best practices and evidence organization." />
      <Section>
        <WarningNotice className="mb-10"><strong>General guidance.</strong> These articles offer practical writing and organization guidance. They are not legal advice and do not describe current immigration rules, fees, deadlines or statistics. Always verify requirements against current official sources and consult a licensed attorney.</WarningNotice>
        <div role="group" aria-label="Filter articles by category" className="mb-10 flex flex-wrap gap-2.5">
          {['All', ...postCategories].map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn('rounded-full border px-4 py-2 text-sm font-medium transition', cat === c ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white text-navy hover:border-navy')}>{c}</button>)}
        </div>
        {shown.length ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{shown.map((p, i) => (
            <li key={p.slug}><Reveal delay={(i % 3) * 70} className="h-full"><article className="card card-hover flex h-full flex-col p-7">
              <div className="flex items-center justify-between gap-3"><p className="eyebrow">{p.category}</p>{p.status === 'draft' && <span className="rounded-full border border-gold/60 bg-[#FBF7EE] px-2.5 py-0.5 text-xs font-semibold text-gold-700">Draft</span>}</div>
              <h2 className="mt-3 font-serif text-xl font-semibold text-navy"><Link to={`/insights/${p.slug}`} className="after:absolute after:inset-0 hover:text-gold-700">{p.title}</Link></h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{p.excerpt}</p>
              <p className="mt-5 flex items-center gap-1.5 text-xs text-ink/75"><Clock aria-hidden="true" size={14} />{p.readingMinutes} min read</p>
            </article></Reveal></li>))}</ul>
        ) : <p className="text-ink/75">No articles in this category yet.</p>}
      </Section>
      <CtaBand />
    </>
  );
}
