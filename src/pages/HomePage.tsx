import { Hero } from '../components/home/Hero';
import { ServicesOverview } from '../components/home/ServicesOverview';
import { WhyChoose } from '../components/home/WhyChoose';
import { AboutPreview } from '../components/home/AboutPreview';
import { Section, SectionHeading } from '../components/ui/Section';
import { ProcessSteps } from '../components/sections/ProcessSteps';
import { ButtonLink } from '../components/ui/Button';
import { StatsDashboard } from '../components/sections/StatsDashboard';
import { FeaturedSamples } from '../components/home/FeaturedSamples';
import { TestimonialsPreview } from '../components/home/TestimonialsPreview';
import { SuccessStoriesPreview } from '../components/home/SuccessStoriesPreview';
import { FaqPreview } from '../components/home/FaqPreview';
import { CtaBand } from '../components/ui/CtaBand';
import { ContactStrip } from '../components/home/ContactStrip';
import { LegalNotice } from '../components/ui/Notice';
import { usePageSeo } from '../hooks/usePageSeo';

export default function HomePage() {
  usePageSeo('/');
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyChoose />
      <AboutPreview />
      <Section labelledBy="proc-title">
        <SectionHeading id="proc-title" eyebrow="Our process" title="A clear path from first message to final delivery" intro="Six defined steps, with scope and boundaries agreed in writing before work begins." />
        <ProcessSteps />
        <div className="mt-10 text-center"><ButtonLink to="/process" variant="secondary" arrow>See the full process</ButtonLink></div>
      </Section>
      <StatsDashboard />
      <FeaturedSamples />
      <TestimonialsPreview />
      <SuccessStoriesPreview />
      <FaqPreview />
      <CtaBand />
      <ContactStrip />
      <div className="container-x pb-16"><LegalNotice /></div>
    </>
  );
}
