import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { Accordion } from '../components/ui/Accordion';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice } from '../components/ui/Notice';
import { generalFaqs } from '../data/faqs';
import { usePageSeo } from '../hooks/usePageSeo';

export default function FaqPage() {
  usePageSeo('/faq', { jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: generalFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) } });
  return (
    <>
      <PageHero crumbs={[{ label: 'FAQ' }]} eyebrow="Frequently asked questions" title="Answers before you reach out" intro="What we do, what we do not do, and how we protect your information." />
      <Section><div className="mx-auto max-w-4xl"><Accordion items={generalFaqs} level={2} /><LegalNotice className="mt-10" /></div></Section>
      <CtaBand title="Still have a question?" text="Send us a short message. We are happy to explain how we work." />
    </>
  );
}
