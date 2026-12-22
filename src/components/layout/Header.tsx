import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Icon } from '../ui/Icon';
import { ButtonLink } from '../ui/Button';
import { mainNav } from '../../data/site';
import { documentationServices, immigrationServices, servicePath } from '../../data/services';
import { cn } from '../../lib/cn';
import { MobileMenu } from './MobileMenu';

const linkCls = ({ isActive }: { isActive: boolean }) =>
  cn('relative rounded px-3 py-2 text-[0.92rem] font-medium text-navy/85 transition hover:text-navy after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100', isActive && 'text-navy after:scale-x-100');

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => { setMega(false); setMobile(false); }, [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    if (!mega) return;
    const click = (e: MouseEvent) => { if (!megaRef.current?.contains(e.target as Node)) setMega(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setMega(false); };
    document.addEventListener('mousedown', click); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', click); document.removeEventListener('keydown', key); };
  }, [mega]);

  const items = mainNav.filter((n) => n.to !== '/services');

  return (
    <header className={cn('no-print sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow', scrolled ? 'border-navy/10 shadow-[0_6px_24px_-14px_rgba(16,29,49,.35)]' : 'border-transparent')}>
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          <NavLink to="/about" className={linkCls}>About</NavLink>
          <div ref={megaRef} className="relative" onMouseEnter={() => window.matchMedia('(hover:hover)').matches && setMega(true)} onMouseLeave={() => setMega(false)}>
            <button type="button" aria-expanded={mega} aria-controls="services-menu" onClick={() => setMega((v) => !v)}
              className={cn('flex items-center gap-1 rounded px-3 py-2 text-[0.92rem] font-medium text-navy/85 transition hover:text-navy', (mega || pathname.startsWith('/services')) && 'text-navy')}>
              Services <ChevronDown aria-hidden="true" size={16} className={cn('transition-transform', mega && 'rotate-180')} />
            </button>
            {mega && (
              <div id="services-menu" className="absolute left-1/2 top-full w-[46rem] -translate-x-1/2 pt-3">
                <div className="grid grid-cols-2 gap-8 rounded-xl border border-navy/10 bg-white p-7 shadow-lift">
                  <div>
                    <p className="eyebrow mb-3">Immigration documentation</p>
                    <ul className="space-y-0.5">
                      {immigrationServices.map((s) => (
                        <li key={s.slug}><Link to={servicePath(s)} className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-navy hover:bg-paper"><Icon name={s.icon} size={18} className="text-gold-700" />{s.shortName}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow mb-3">Business & financial documentation</p>
                    <ul className="space-y-0.5">
                      {documentationServices.map((s) => (
                        <li key={s.slug}><Link to={servicePath(s)} className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-navy hover:bg-paper"><Icon name={s.icon} size={18} className="text-gold-700" />{s.shortName}</Link></li>
                      ))}
                    </ul>
                    <Link to="/services" className="link-arrow mt-4 text-sm">View all services &rarr;</Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          {items.filter((n) => n.to !== '/about').map((n) => <NavLink key={n.to} to={n.to} className={linkCls}>{n.label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <ButtonLink to="/book-consultation" small className="hidden sm:inline-flex">Book Consultation</ButtonLink>
          <button type="button" className="rounded-md p-2 text-navy hover:bg-paper lg:hidden" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile((v) => !v)}>
            {mobile ? <X aria-hidden="true" size={26} /> : <Menu aria-hidden="true" size={26} />}
          </button>
        </div>
      </div>
      <MobileMenu open={mobile} onClose={() => setMobile(false)} />
    </header>
  );
}
