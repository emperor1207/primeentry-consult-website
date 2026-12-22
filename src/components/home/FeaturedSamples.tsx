import { Link } from 'react-router-dom';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';
import { featuredSamples } from '../../data/samples';

export function FeaturedSamples() {
  return (
    <Section labelledBy="samples-title">
      <SectionHeading id="samples-title" eyebrow="Featured document samples" title="See the standard of our work" intro="Redacted, watermarked excerpts. Identifying details are removed and nothing can be downloaded." />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredSamples().map((s, i) => (
          <li key={s.id}>
            <Reveal delay={i * 80} className="h-full">
              <Link to={`/work-samples?sample=${s.id}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="bg-paper p-5"><div className="aspect-[4/5] overflow-hidden rounded-sm bg-white shadow-lift ring-1 ring-navy/10"><img src={s.cover} alt={`Redacted cover preview of ${s.title}`} loading="lazy" decoding="async" draggable={false} className="sample-image h-full w-full object-contain bg-white transition duration-500 group-hover:scale-[1.03]" /></div></div>
                <div className="p-5"><p className="eyebrow">{s.category}</p><h3 className="mt-1.5 font-serif text-lg font-semibold text-navy">{s.title}</h3><p className="mt-2 text-sm font-semibold text-gold-700">Preview &rarr;</p></div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center"><ButtonLink to="/work-samples" variant="secondary" arrow>Browse all samples</ButtonLink></div>
    </Section>
  );
}
