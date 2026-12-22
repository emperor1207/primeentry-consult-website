import { Section } from '../ui/Section';
import { Accordion } from '../ui/Accordion';
import { ButtonLink } from '../ui/Button';
import { homeFaqs } from '../../data/faqs';

export function FaqPreview() {
  return (
    <Section tone="paper" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-3">Frequently asked questions</p>
          <h2 id="faq-title" className="h-section">Straight answers about how we work</h2>
          <div className="gold-rule mt-5" aria-hidden="true" />
          <ButtonLink to="/faq" variant="dark" className="mt-8" arrow>All questions</ButtonLink>
        </div>
        <div className="lg:col-span-8"><Accordion items={homeFaqs} /></div>
      </div>
    </Section>
  );
}
