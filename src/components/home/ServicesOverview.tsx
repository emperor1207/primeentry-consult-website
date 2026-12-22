import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section, SectionHeading } from '../ui/Section';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';
import { getService, immigrationServices, servicePath } from '../../data/services';

export function ServicesOverview() {
  const list = [...immigrationServices, getService('business-plans')!, getService('financial-projections')!];
  return (
    <Section tone="paper" labelledBy="svc-title">
      <SectionHeading id="svc-title" eyebrow="Our services" title="Documentation support across the immigration journey" intro="From petition narratives to investor-grade business plans, we prepare clear, consistent documents from the facts and records you provide." />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((s, i) => (
          <li key={s.slug}>
            <Reveal delay={(i % 4) * 70} className="h-full">
              <Link to={servicePath(s)} className="card card-hover group flex h-full flex-col p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold-300"><Icon name={s.icon} size={22} /></span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{s.shortName}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-gold-700">Learn more <ArrowRight aria-hidden="true" size={15} className="transition group-hover:translate-x-1" /></span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center"><ButtonLink to="/services" variant="secondary" arrow>Explore all services</ButtonLink></div>
    </Section>
  );
}
