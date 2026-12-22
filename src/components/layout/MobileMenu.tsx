import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { mainNav } from '../../data/site';
import { documentationServices, immigrationServices, servicePath } from '../../data/services';
import { ButtonLink } from '../ui/Button';
import { cn } from '../../lib/cn';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [svc, setSvc] = useState(false);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [open, onClose]);
  if (!open) return null;
  const row = ({ isActive }: { isActive: boolean }) => cn('block rounded-md px-3 py-3.5 text-base font-medium text-navy hover:bg-paper', isActive && 'bg-paper');
  return (
    <div id="mobile-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-navy/10 bg-white lg:hidden">
      <nav aria-label="Mobile" className="container-x py-4">
        <ul>
          {mainNav.map((n) => n.to === '/services' ? (
            <li key={n.to}>
              <button type="button" aria-expanded={svc} onClick={() => setSvc((v) => !v)} className="flex w-full items-center justify-between rounded-md px-3 py-3.5 text-base font-medium text-navy hover:bg-paper">
                Services <ChevronDown aria-hidden="true" size={18} className={cn('transition-transform', svc && 'rotate-180')} />
              </button>
              {svc && (
                <div className="mb-2 ml-3 border-l border-gold/50 pl-3">
                  <Link to="/services" className="block rounded-md px-3 py-2.5 text-sm font-semibold text-gold-700">All services</Link>
                  <p className="eyebrow mt-2 px-3">Immigration</p>
                  {immigrationServices.map((s) => <Link key={s.slug} to={servicePath(s)} className="block rounded-md px-3 py-2.5 text-sm text-navy hover:bg-paper">{s.shortName}</Link>)}
                  <p className="eyebrow mt-3 px-3">Business &amp; financial</p>
                  {documentationServices.map((s) => <Link key={s.slug} to={servicePath(s)} className="block rounded-md px-3 py-2.5 text-sm text-navy hover:bg-paper">{s.shortName}</Link>)}
                </div>
              )}
            </li>
          ) : (
            <li key={n.to}><NavLink to={n.to} className={row}>{n.label}</NavLink></li>
          ))}
          <li><NavLink to="/testimonials" className={row}>Testimonials</NavLink></li>
          <li><NavLink to="/faq" className={row}>FAQ</NavLink></li>
        </ul>
        <ButtonLink to="/book-consultation" className="mt-4 w-full" arrow>Book a Consultation</ButtonLink>
      </nav>
    </div>
  );
}
