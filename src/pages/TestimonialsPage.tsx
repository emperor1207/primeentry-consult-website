import { useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { TestimonialCard } from '../components/sections/TestimonialCard';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { testimonialCategories, testimonials } from '../data/testimonials';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { usePageSeo } from '../hooks/usePageSeo';
import { cn } from '../lib/cn';
import type { Testimonial } from '../types';

function Lightbox({ t, onClose }: { t: Testimonial; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={`Original ${t.source} review by ${t.name}`} className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-lift">
        <div className="mb-3 flex items-center justify-between"><p className="font-semibold text-navy">Original {t.source} review &middot; {t.name}</p><button type="button" onClick={onClose} aria-label="Close" className="rounded p-1.5 hover:bg-paper"><X aria-hidden="true" size={20} /></button></div>
        <div className="max-h-[75vh] overflow-auto rounded-md border border-navy/10 bg-paper"><img src={t.screenshot} alt={`Screenshot of the original ${t.source} review by ${t.name}: "${t.quote}"`} className="mx-auto h-auto w-full" /></div>
      </div>
    </div>
  );
}

const PAGE = 12;

export default function TestimonialsPage() {
  usePageSeo('/testimonials');
  const [open, setOpen] = useState<Testimonial | null>(null);
  const [cat, setCat] = useState('All');
  const [limit, setLimit] = useState(PAGE);
  const counts = useMemo(() => Object.fromEntries(testimonialCategories.map((c) => [c, testimonials.filter((t) => t.category === c).length])), []);
  const shown = (cat === 'All' ? testimonials : testimonials.filter((t) => t.category === cat));
  return (
    <>
      <PageHero crumbs={[{ label: 'Testimonials' }]} eyebrow="Client testimonials" title="What clients say about working with us" intro={`${testimonials.length} testimonials from clients, published with their permission. Reviews left on Fiverr include the original screenshot.`} />
      <Section>
        <div role="group" aria-label="Filter testimonials by service" className="mb-10 flex flex-wrap gap-2.5">
          {['All', ...testimonialCategories].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => { setCat(c); setLimit(PAGE); }}
              className={cn('rounded-full border px-4 py-2 text-sm font-medium transition', cat === c ? 'border-navy bg-navy text-white' : 'border-navy/20 bg-white text-navy hover:border-navy')}>
              {c} <span className={cn('ml-1 text-xs', cat === c ? 'text-gold-300' : 'text-ink/80')}>{c === 'All' ? testimonials.length : counts[c]}</span>
            </button>))}
        </div>
        <h2 className="sr-only">Testimonials</h2>
        <p className="sr-only" aria-live="polite">{shown.length} testimonials shown</p>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{shown.slice(0, limit).map((t, i) => <li key={t.id}><Reveal delay={(i % 3) * 80} className="h-full"><TestimonialCard t={t} onView={setOpen} /></Reveal></li>)}</ul>
        {limit < shown.length && <div className="mt-10 text-center"><button type="button" className="btn btn-secondary" onClick={() => setLimit((l) => l + PAGE)}>Show more testimonials ({shown.length - limit} remaining)</button></div>}
        <LegalNotice className="mt-12" />
      </Section>
      <CtaBand />
      {open && <Lightbox t={open} onClose={() => setOpen(null)} />}
    </>
  );
}
