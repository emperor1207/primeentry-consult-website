import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';
import { TestimonialCard } from '../sections/TestimonialCard';
import { featuredTestimonialIds, testimonials } from '../../data/testimonials';

export function TestimonialsPreview() {
  const picks = featuredTestimonialIds.map((id) => testimonials.find((t) => t.id === id)!).filter(Boolean);
  return (
    <Section tone="paper" labelledBy="testi-title">
      <SectionHeading id="testi-title" eyebrow="Client testimonials" title="In our clients' own words" intro="Testimonials from clients, published with their permission." />
      <div className="grid gap-6 lg:grid-cols-3">{picks.map((t, i) => <Reveal key={t.id} delay={i * 90} className="h-full"><TestimonialCard t={t} /></Reveal>)}</div>
      <div className="mt-10 text-center"><ButtonLink to="/testimonials" variant="secondary" arrow>Read all testimonials</ButtonLink></div>
    </Section>
  );
}
