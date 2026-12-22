import { Star, BadgeCheck, Quote } from 'lucide-react';
import type { Testimonial } from '../../types';

export function TestimonialCard({ t, onView }: { t: Testimonial; onView?: (t: Testimonial) => void }) {
  const meta = [t.role, t.country].filter(Boolean).join(' \u00b7 ');
  return (
    <figure className="card flex h-full flex-col p-7">
      <Quote aria-hidden="true" className="text-gold/70" size={30} strokeWidth={1.4} />
      <div className="mt-3 flex gap-0.5" role="img" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: t.rating }).map((_, i) => <Star key={i} aria-hidden="true" size={16} className="fill-gold text-gold" />)}</div>
      <blockquote className="mt-4 flex-1 leading-relaxed text-ink/90"><p>&ldquo;{t.quote}&rdquo;</p></blockquote>
      <figcaption className="mt-6 border-t border-navy/10 pt-4">
        <p className="font-semibold text-navy">{t.name}</p>
        <p className="text-sm text-ink/70">{meta ? `${meta} \u00b7 ` : ''}{t.category}</p>
        {t.source && <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-700"><BadgeCheck aria-hidden="true" size={15} /> Review left on {t.source}</p>}
        {onView && t.screenshot && <div><button type="button" onClick={() => onView(t)} className="mt-2 text-sm font-semibold text-navy underline underline-offset-2 hover:text-gold-700">View original review</button></div>}
      </figcaption>
    </figure>
  );
}
