import { stats, statsWarning } from '../../data/stats';
import { useInView } from '../../hooks/useInView';
import { useCountUp } from '../../hooks/useCountUp';
import { Section, SectionHeading } from '../ui/Section';
import { WarningNotice } from '../ui/Notice';
import { Reveal } from '../ui/Reveal';
import type { Stat } from '../../types';

function StatCard({ s, start, i }: { s: Stat; start: boolean; i: number }) {
  const shown = useCountUp(s.value, start, s.decimals ?? 0);
  const pct = s.suffix === '%';
  return (
    <Reveal delay={i * 60} className="h-full">
      <div className="h-full rounded-xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur transition hover:border-gold/60 hover:bg-white/[0.07]">
        <p className="font-serif text-5xl font-semibold text-white"><span className="sr-only">{s.value}{s.suffix ?? ''}</span><span aria-hidden="true">{shown}{s.suffix}</span></p>
        <p className="mt-3 text-sm font-medium leading-snug text-white/80">{s.label}</p>
        {pct && <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15" aria-hidden="true"><div className="h-full rounded-full bg-gold transition-all duration-[1600ms] ease-out" style={{ width: start ? `${s.value}%` : '0%' }} /></div>}
      </div>
    </Reveal>
  );
}

export function StatsDashboard({ compact }: { compact?: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Section tone="navy" labelledBy="stats-title" className="relative isolate overflow-hidden">
      <div className="pattern-grid absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <SectionHeading id="stats-title" eyebrow="Experience & portfolio" title="A documented track record, reported transparently"
        intro={compact ? undefined : 'Historical portfolio figures reported by PrimeEntry Consult. We label them as reported, and we explain exactly what they do and do not mean.'} />
      <div ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => <StatCard key={s.label} s={s} i={i} start={inView} />)}
      </div>
      <WarningNotice onDark className="mt-8"><strong className="text-white">Historical outcomes do not guarantee future approvals.</strong> {statsWarning.replace('Historical outcomes do not guarantee future approvals. ', '')}</WarningNotice>
    </Section>
  );
}
