import { Link } from 'react-router-dom';
import { Logo } from '../ui/Logo';
import { channels } from './channels';
import { footerGroups, site, SHORT_DISCLAIMER, OUTCOME_DISCLAIMER } from '../../data/site';
import { immigrationServices, servicePath } from '../../data/services';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark no-print bg-navy-950 text-white/80">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark />
            <p className="mt-5 max-w-sm font-serif text-lg italic text-gold-300">{site.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">Independent immigration documentation, professional writing, financial modeling and business plan consulting.</p>
            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Contact and social links">
              {channels.map((c) => (
                <li key={c.id}>
                  <a href={c.href} aria-label={`${c.label}: ${c.value}`} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition hover:border-gold hover:bg-gold hover:text-navy">
                    <c.icon size={18} aria-hidden={true} strokeWidth={1.8} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest !text-white">Services</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm lg:grid-cols-1">
              {immigrationServices.map((s) => <li key={s.slug}><Link to={servicePath(s)} className="hover:text-gold-300">{s.shortName}</Link></li>)}
              <li><Link to="/business-plans" className="hover:text-gold-300">Business Plans</Link></li>
              <li><Link to="/financial-projections" className="hover:text-gold-300">Financial Projections</Link></li>
            </ul>
          </nav>
          {footerGroups.map((g) => (
            <nav key={g.title} aria-label={g.title} className="lg:col-span-2">
              <h2 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest !text-white">{g.title}</h2>
              <ul className="space-y-2.5 text-sm">{g.links.map((l) => <li key={l.to}><Link to={l.to} className="hover:text-gold-300">{l.label}</Link></li>)}</ul>
            </nav>
          ))}
          <div className="lg:col-span-1" />
        </div>
        <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 text-sm md:grid-cols-2">
          <div>
            <p className="font-semibold text-white">Get in touch</p>
            <p className="mt-2"><a className="hover:text-gold-300" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="mt-1"><a className="hover:text-gold-300" href={site.whatsapp.url} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsapp.display}</a></p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-white/60">{site.responseInfo}</p>
          </div>
          <p className="text-xs leading-relaxed text-white/60"><strong className="text-white/85">Important:</strong> {SHORT_DISCLAIMER} {OUTCOME_DISCLAIMER} PrimeEntry Consult is not affiliated with USCIS or any government agency.</p>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>&copy; {year} {site.name}. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1"><Link to="/privacy-policy" className="hover:text-gold-300">Privacy</Link><Link to="/terms-of-service" className="hover:text-gold-300">Terms</Link><Link to="/legal-disclaimer" className="hover:text-gold-300">Disclaimer</Link></p>
        </div>
      </div>
    </footer>
  );
}
