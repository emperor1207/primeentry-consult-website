import { Link } from 'react-router-dom';
import { ArrowRight, Ban, Check } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { deliverables, documentationServices, immigrationServices, outOfScope, servicePath } from '../data/services';
import type { Service } from '../types';
import { usePageSeo } from '../hooks/usePageSeo';

const Card = ({ s, i }: { s: Service; i: number }) => (
  <li><Reveal delay={(i % 3) * 70} className="h-full"><Link to={servicePath(s)} className="card card-hover group flex h-full flex-col p-7">
    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold-300"><Icon name={s.icon} size={22} /></span>
    <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{s.shortName}</h3>
    <p className="mt-1 text-sm font-medium text-gold-700">{s.title}</p>
    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{s.tagline}</p>
    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-gold-700">View service <ArrowRight aria-hidden="true" size={15} className="transition group-hover:translate-x-1" /></span>
  </Link></Reveal></li>
);

export default function ServicesPage() {
  usePageSeo('/services');
  return (
    <>
      <PageHero crumbs={[{ label: 'Services' }]} eyebrow="Our services" title="Documentation and business-writing support" intro="Clear, accurate, well-organized documents, prepared from the facts and records you provide. Each service page explains scope, deliverables and limits." />
      <Section labelledBy="imm-t">
        <SectionHeading id="imm-t" eyebrow="Immigration documentation" title="Support by category" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{immigrationServices.map((s, i) => <Card key={s.slug} s={s} i={i} />)}</ul>
      </Section>
      <Section tone="paper" labelledBy="biz-t">
        <SectionHeading id="biz-t" eyebrow="Business & financial documentation" title="Plans, projections and evidence organization" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{documentationServices.map((s, i) => <Card key={s.slug} s={s} i={i} />)}</ul>
      </Section>
      <Section labelledBy="del-t">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading id="del-t" eyebrow="Document deliverables" title="What we can prepare" className="!mb-8" />
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">{deliverables.map((d) => <li key={d} className="flex gap-2.5 text-sm text-ink/85"><Check aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-gold-700" strokeWidth={2.5} />{d}</li>)}</ul>
          </div>
          <Reveal>
            <div className="rounded-xl border border-navy/15 bg-paper p-8">
              <h3 className="font-serif text-2xl font-semibold text-navy">Outside our scope</h3>
              <p className="mt-2 text-ink/75">As a non-attorney document preparation service we do not provide:</p>
              <ul className="mt-5 space-y-3">{outOfScope.map((d) => <li key={d} className="flex gap-3 text-ink/85"><Ban aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-navy/60" />{d}</li>)}</ul>
              <p className="mt-5 text-sm text-ink/70">For these, please consult a licensed immigration attorney or accredited representative. We are glad to work alongside your attorney on documents and exhibits.</p>
            </div>
          </Reveal>
        </div>
        <LegalNotice variant="service" className="mt-12" />
      </Section>
      <CtaBand />
    </>
  );
}
