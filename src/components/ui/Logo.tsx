import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

/** Gradient mark from the supplied logo + typeset wordmark (so it stays crisp and legible on light and dark backgrounds). */
export function Logo({ onDark, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="PrimeEntry Consult home" className={cn('group inline-flex items-center gap-3', className)}>
      <img src="/images/logo-mark-sm.png" alt="" width={44} height={31} className="h-8 w-auto sm:h-9" />
      <span className="leading-none">
        <span className={cn('block font-serif text-xl font-semibold tracking-tight sm:text-[1.4rem]', onDark ? 'text-white' : 'text-navy')}>PrimeEntry</span>{' '}
        <span className={cn('mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.42em]', onDark ? 'text-gold-300' : 'text-gold-700')}>Consult</span>
      </span>
    </Link>
  );
}
