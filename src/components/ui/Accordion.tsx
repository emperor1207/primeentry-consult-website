import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Faq } from '../../types';
import { cn } from '../../lib/cn';

/** Accessible disclosure list (button + region, aria-expanded / aria-controls). */
export function Accordion({ items, onDark, level = 3 }: { items: Faq[]; onDark?: boolean; level?: 2 | 3 }) {
  const H = `h${level}` as 'h2' | 'h3';
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className={cn('divide-y rounded-xl border', onDark ? 'divide-white/10 border-white/15' : 'divide-navy/10 border-navy/10 bg-white')}>
      {items.map((it, i) => {
        const isOpen = open === i; const bid = `${base}-b${i}`; const pid = `${base}-p${i}`;
        return (
          <div key={it.q}>
            <H className="font-sans text-base font-semibold">
              <button id={bid} type="button" aria-expanded={isOpen} aria-controls={pid} onClick={() => setOpen(isOpen ? null : i)}
                className={cn('flex w-full items-center justify-between gap-6 px-5 py-5 text-left transition sm:px-6', onDark ? 'text-white hover:bg-white/5' : 'text-navy hover:bg-paper')}>
                <span>{it.q}</span>
                <ChevronDown aria-hidden="true" size={20} className={cn('shrink-0 text-gold-700 transition-transform duration-300', isOpen && 'rotate-180')} />
              </button>
            </H>
            <div id={pid} role="region" aria-labelledby={bid} className="accordion-panel" data-open={isOpen}>
              <div><p className={cn('px-5 pb-6 pr-10 leading-relaxed sm:px-6', onDark ? 'text-white/80' : 'text-ink/80')}>{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
