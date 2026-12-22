import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Reveal } from './Reveal';

export function Section({ children, tone = 'white', id, className, labelledBy }: { children: ReactNode; tone?: 'white' | 'paper' | 'navy'; id?: string; className?: string; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('section-y', tone === 'paper' && 'bg-paper', tone === 'navy' && 'on-dark bg-navy text-white', className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', id, className }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; align?: 'left' | 'center'; id?: string; className?: string }) {
  return (
    <Reveal className={cn('mb-12 max-w-3xl lg:mb-14', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 id={id} className="h-section">{title}</h2>
      <div className={cn('gold-rule mt-5', align === 'center' && 'mx-auto')} aria-hidden="true" />
      {intro && <p className="lead mt-5">{intro}</p>}
    </Reveal>
  );
}
