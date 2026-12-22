import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'dark' | 'light';
const v: Record<Variant, string> = { primary: 'btn-primary', secondary: 'btn-secondary', dark: 'btn-dark', light: 'btn-light' };

interface Common { variant?: Variant; small?: boolean; arrow?: boolean; className?: string; children: ReactNode }

export function ButtonLink({ to, href, variant = 'primary', small, arrow, className, children, external }: Common & { to?: string; href?: string; external?: boolean }) {
  const cls = cn('btn', v[variant], small && 'btn-sm', className);
  const inner = (<>{children}{arrow && <ArrowRight aria-hidden="true" size={18} />}</>);
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  return <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>;
}

export function Button({ variant = 'primary', small, arrow, className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn('btn', v[variant], small && 'btn-sm', className)} {...rest}>
      {children}{arrow && <ArrowRight aria-hidden="true" size={18} />}
    </button>
  );
}
