import { ArrowUpRight } from 'lucide-react';
import { channels } from '../layout/channels';
import { Reveal } from '../ui/Reveal';

export function ContactChannels({ dark }: { dark?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {channels.map((c, i) => (
        <li key={c.id}>
          <Reveal delay={i * 50} className="h-full">
            <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`group flex h-full items-start gap-4 rounded-xl border p-5 transition duration-300 hover:-translate-y-0.5 ${dark ? 'border-white/15 bg-white/[0.04] hover:border-gold/70' : 'card card-hover'}`}>
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${dark ? 'bg-white/10 text-gold-300' : 'bg-navy text-gold-300'}`}><c.icon size={22} aria-hidden={true} strokeWidth={1.6} /></span>
              <span className="min-w-0 flex-1">
                <span className={`flex items-center justify-between font-semibold ${dark ? 'text-white' : 'text-navy'}`}>{c.label}<ArrowUpRight aria-hidden="true" size={16} className="opacity-0 transition group-hover:opacity-100" />{c.external && <span className="sr-only">(opens in a new tab)</span>}</span>
                <span className={`mt-0.5 block break-words text-sm ${dark ? 'text-gold-300' : 'text-gold-700'}`}>{c.value}</span>
                <span className={`mt-1.5 block text-sm ${dark ? 'text-white/65' : 'text-ink/65'}`}>{c.blurb}</span>
              </span>
            </a>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
