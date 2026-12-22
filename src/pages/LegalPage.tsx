import { PageHero } from '../components/ui/PageHero';
import { Section } from '../components/ui/Section';
import { legalDisclaimer, privacyPolicy, termsOfService, type LegalSection } from '../data/legal';
import { site } from '../data/site';
import { usePageSeo } from '../hooks/usePageSeo';
import { Link } from 'react-router-dom';

const docs = {
  '/privacy-policy': { title: 'Privacy Policy', sections: privacyPolicy },
  '/terms-of-service': { title: 'Terms of Service', sections: termsOfService },
  '/legal-disclaimer': { title: 'Legal Disclaimer', sections: legalDisclaimer },
} as const;

export default function LegalPage({ path }: { path: keyof typeof docs }) {
  usePageSeo(path);
  const d = docs[path]; const sections: readonly LegalSection[] = d.sections;
  return (
    <>
      <PageHero crumbs={[{ label: d.title }]} title={d.title} intro={`Last updated ${site.lastUpdated}`} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="prose-pe">{sections.map((s) => (
            <section key={s.heading}><h2 className="font-serif">{s.heading}</h2>{s.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {s.bullets && <ul className="mb-4 list-disc space-y-1.5 pl-6 text-ink/85">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}</section>))}</div>
          <p className="mt-10 border-t border-navy/10 pt-6 text-sm text-ink/70">Questions? <Link to="/contact" className="font-semibold text-gold-700 underline">Contact us</Link> or email <a className="font-semibold text-gold-700 underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </div>
      </Section>
    </>
  );
}
