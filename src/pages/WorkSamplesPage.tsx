import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { SampleCard } from '../components/samples/SampleCard';
import { SampleViewer } from '../components/samples/SampleViewer';
import { WarningNotice } from '../components/ui/Notice';
import { CtaBand } from '../components/ui/CtaBand';
import { sampleCategories, samples } from '../data/samples';
import { cn } from '../lib/cn';
import { usePageSeo } from '../hooks/usePageSeo';

const PAGE = 12;

export default function WorkSamplesPage() {
  usePageSeo('/work-samples');
  const [params, setParams] = useSearchParams();
  const cat = params.get('category') ?? 'All';
  const type = params.get('type') ?? 'All';
  const open = samples.find((s) => s.id === params.get('sample')) ?? null;
  const [limit, setLimit] = useState(PAGE);
  useEffect(() => setLimit(PAGE), [cat, type]);

  const inCat = useMemo(() => (cat === 'All' ? samples : samples.filter((s) => s.category === cat)), [cat]);
  const types = useMemo(() => Array.from(new Set(inCat.map((s) => s.documentType))).sort(), [inCat]);
  const shown = type === 'All' ? inCat : inCat.filter((s) => s.documentType === type);
  const counts = useMemo(() => Object.fromEntries(sampleCategories.map((c) => [c, samples.filter((s) => s.category === c).length])), []);

  const update = (mut: (p: URLSearchParams) => void) => { const p = new URLSearchParams(params); mut(p); setParams(p, { replace: true }); };
  const chip = (label: string, count: number) => (
    <button key={label} type="button" aria-pressed={cat === label} onClick={() => update((p) => { p.delete('type'); if (label === 'All') p.delete('category'); else p.set('category', label); })}
      className={cn('rounded-full border px-4 py-2 text-sm font-medium transition', cat === label ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white text-navy hover:border-navy')}>
      {label} <span className={cn('ml-1 text-xs', cat === label ? 'text-gold-300' : 'text-ink/80')}>{count}</span>
    </button>
  );

  return (
    <>
      <PageHero crumbs={[{ label: 'Work samples' }]} eyebrow="Document gallery" title="Samples of our documentation" intro={`${samples.length} redacted excerpts of the documents we prepare. Every preview is watermarked, shown as images only and cannot be downloaded.`} />
      <Section>
        <WarningNotice className="mb-10"><strong>About these samples.</strong> Client names, employers, institutions, locations, contact details and identifiers are redacted. Previews show only a few excerpt pages, are watermarked, and cannot be downloaded. They illustrate structure and style, are not legal advice, and may not be copied or reused. Content reflects each client&apos;s own information; any legal argument in a filing comes from the client or their attorney.</WarningNotice>
        <div role="group" aria-label="Filter samples by category" className="flex flex-wrap gap-2.5">
          {chip('All', samples.length)}
          {sampleCategories.map((c) => chip(c, counts[c] ?? 0))}
        </div>
        <div className="mb-10 mt-6 flex flex-wrap items-center gap-3">
          <label htmlFor="doctype" className="text-sm font-semibold text-navy">Document type</label>
          <select id="doctype" className="field-input !w-auto min-w-56" value={type} onChange={(e) => update((p) => (e.target.value === 'All' ? p.delete('type') : p.set('type', e.target.value)))}>
            <option value="All">All document types</option>
            {types.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <p className="text-sm text-ink/70" aria-live="polite">Showing {Math.min(limit, shown.length)} of {shown.length} samples</p>
        </div>
        <h2 className="sr-only">Sample documents</h2>
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{shown.slice(0, limit).map((s) => <li key={s.id}><SampleCard sample={s} onPreview={(x) => update((p) => p.set('sample', x.id))} /></li>)}</ul>
        {limit < shown.length && <div className="mt-12 text-center"><button type="button" className="btn btn-secondary" onClick={() => setLimit((l) => l + PAGE)}>Show more samples ({shown.length - limit} remaining)</button></div>}
      </Section>
      <CtaBand />
      {open && <SampleViewer sample={open} onClose={() => update((p) => p.delete('sample'))} />}
    </>
  );
}
