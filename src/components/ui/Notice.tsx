import { Scale, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OUTCOME_DISCLAIMER, SERVICE_DISCLAIMER, SHORT_DISCLAIMER } from '../../data/site';
import { cn } from '../../lib/cn';

export function LegalNotice({ variant = 'short', className }: { variant?: 'short' | 'service'; className?: string }) {
  return (
    <aside aria-label="Legal notice" className={cn('flex gap-4 rounded-xl border border-gold/40 bg-[#FBF7EE] p-5 text-sm leading-relaxed text-ink/85 sm:p-6', className)}>
      <Scale aria-hidden="true" className="mt-0.5 shrink-0 text-gold-700" size={22} strokeWidth={1.6} />
      <div>
        <p className="font-semibold text-navy">Important notice</p>
        <p className="mt-1">{variant === 'service' ? SERVICE_DISCLAIMER : SHORT_DISCLAIMER} {OUTCOME_DISCLAIMER}{' '}
          <Link to="/legal-disclaimer" className="font-semibold text-gold-700 underline underline-offset-2 hover:text-navy">Read the full disclaimer</Link>.</p>
      </div>
    </aside>
  );
}

export function WarningNotice({ children, onDark, className }: { children: React.ReactNode; onDark?: boolean; className?: string }) {
  return (
    <div role="note" className={cn('flex gap-3 rounded-xl border p-5 text-sm leading-relaxed', onDark ? 'border-gold/40 bg-white/5 text-white/90' : 'border-gold/40 bg-[#FBF7EE] text-ink/85', className)}>
      <ShieldAlert aria-hidden="true" className={cn('mt-0.5 shrink-0', onDark ? 'text-gold-300' : 'text-gold-700')} size={22} strokeWidth={1.6} />
      <p>{children}</p>
    </div>
  );
}
