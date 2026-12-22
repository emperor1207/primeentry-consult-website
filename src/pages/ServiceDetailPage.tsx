import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { Accordion } from '../components/ui/Accordion';
import { ButtonLink } from '../components/ui/Button';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { Icon } from '../components/ui/Icon';
import { defaultProcess, getService, servicePath } from '../data/services';
import { samples } from '../data/samples';
import { usePageSeo } from '../hooks/usePageSeo';
import NotFoundPage from './NotFoundPage';

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">{items.map((t) => <li key={t} className="flex gap-3 leading-snug text-ink/85"><Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-gold-700" strokeWidth={2.5} />{t}</li>)}</ul>
);

export default function ServiceDetailPage({ slug: fixed }: { slug?: string }) {
  const params = useParams();
  const service = getService(fixed ?? params.slug ?? '');
  const path = service ? servicePath(service) : '/404';
  usePageSeo(path, service ? { jsonLd: { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.seoDescription, provider: { '@type': 'ProfessionalService', name: 'PrimeEntry Consult' } } } : undefined);
  if (!service) return <NotFoundPage />;
  const related = samples.filter((s) => service.sampleCategories.includes(s.category)).slice(0, 3);
  const steps = service.process ?? defaultProcess;

  return (
    <>
      <PageHero crumbs={[{ label: 'Services', to: '/services' }, { label: service.shortName }]} eyebrow={service.group === 'immigration' ? 'Immigration documentation' : 'Business & financial documentation'} title={service.title} intro={service.tagline}>
        <ButtonLink to={`/book-consultation?service=${encodeURIComponent(service.shortName)}`} arrow>Request a consultation</ButtonLink>
        <ButtonLink to="/work-samples" variant="light">View work samples</ButtonLink>
      </PageHero>

      <Section labelledBy="intro-t">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7"><h2 id="intro-t" className="h-section">Service introduction</h2><div className="gold-rule mt-5" aria-hidden="true" /><p className="lead mt-6">{service.intro}</p></Reveal>
          <Reveal className="lg:col-span-5" delay={100}><div className="card p-7"><h3 className="font-serif text-xl font-semibold text-navy">Who this is for</h3><div className="mt-4"><List items={service.audience} /></div></div></Reveal>
        </div>
      </Section>

      <Section tone="paper" labelledBy="needs-t">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal><h2 id="needs-t" className="font-serif text-2xl font-semibold text-navy sm:text-3xl">Overview of documentation needs</h2><p className="mt-3 text-ink/75">Typical information and records involved. Your specific needs may differ.</p><div className="mt-6"><List items={service.documentationNeeds} /></div></Reveal>
          <Reveal delay={100}><h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">Scope of available writing assistance</h2><p className="mt-3 text-ink/75">What PrimeEntry Consult can help prepare from your information.</p><div className="mt-6"><List items={service.writingScope} /></div></Reveal>
        </div>
      </Section>

      <Section labelledBy="wp-t">
        <SectionHeading id="wp-t" eyebrow="Deliverables" title="Typical work products" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{service.workProducts.map((w, i) => <li key={w}><Reveal delay={(i % 3) * 60}><div className="card flex items-center gap-4 p-5"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-gold-300"><Icon name="FileText" size={20} /></span><span className="font-medium text-navy">{w}</span></div></Reveal></li>)}</ul>
        {service.extras?.map((x) => (
          <div key={x.title} className="mt-14"><h3 className="font-serif text-2xl font-semibold text-navy">{x.title}</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">{x.items.map((t) => <li key={t} className="flex gap-3 text-ink/85"><Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-gold-700" strokeWidth={2.5} />{t}</li>)}</ul></div>))}
      </Section>

      <Section tone="paper" labelledBy="prep-t">
        <SectionHeading id="prep-t" eyebrow="Our preparation process" title="How we work with you" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{steps.map((s, i) => <li key={s.title}><Reveal delay={(i % 3) * 70} className="h-full"><div className="card h-full p-6"><span className="font-serif text-3xl font-semibold text-gold-600" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3 className="mt-2 font-serif text-lg font-semibold text-navy">{s.title}</h3><p className="mt-2 text-sm text-ink/75">{s.text}</p></div></Reveal></li>)}</ol>
      </Section>

      {related.length > 0 && (
        <Section labelledBy="rel-t">
          <SectionHeading id="rel-t" eyebrow="Related sample documents" title="See similar work" intro="Redacted and watermarked previews." />
          <ul className="grid gap-5 sm:grid-cols-3">{related.map((s) => <li key={s.id}><Link to={`/work-samples?sample=${s.id}`} className="card card-hover group block overflow-hidden"><div className="aspect-[4/3] overflow-hidden bg-paper"><img src={s.cover} alt={`Redacted cover preview of ${s.title}`} loading="lazy" draggable={false} className="sample-image h-full w-full object-contain bg-white transition duration-500 group-hover:scale-[1.03]" /></div><div className="p-5"><p className="eyebrow">{s.category}</p><p className="mt-1 font-serif text-lg font-semibold text-navy">{s.title}</p></div></Link></li>)}</ul>
        </Section>
      )}

      <Section tone="paper" labelledBy="faq-t">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="eyebrow mb-3">FAQ</p><h2 id="faq-t" className="h-section">{service.shortName} questions</h2><div className="gold-rule mt-5" aria-hidden="true" /></div>
          <div className="lg:col-span-8"><Accordion items={service.faqs} /></div>
        </div>
        <LegalNotice variant="service" className="mt-12" />
      </Section>
      <CtaBand title={`Discuss your ${service.shortName} documentation`} />
    </>
  );
}
