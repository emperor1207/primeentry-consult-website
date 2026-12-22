import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { ButtonLink } from '../components/ui/Button';
import { usePageSeo } from '../hooks/usePageSeo';

export default function NotFoundPage() {
  usePageSeo('/404');
  return (
    <>
      <PageHero eyebrow="Error 404" title="We could not find that page" intro="The page may have moved or the link may be incorrect. These pages may help." />
      <Section>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/" arrow>Go to the homepage</ButtonLink>
          <ButtonLink to="/services" variant="secondary">Our services</ButtonLink>
          <ButtonLink to="/work-samples" variant="secondary">Work samples</ButtonLink>
          <ButtonLink to="/contact" variant="secondary">Contact us</ButtonLink>
        </div>
      </Section>
    </>
  );
}
