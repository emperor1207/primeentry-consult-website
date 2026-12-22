import { Check } from 'lucide-react';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';

export function AboutPreview() {
  return (
    <Section tone="paper" labelledBy="about-title">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow mb-3">About PrimeEntry Consult</p>
          <h2 id="about-title" className="h-section">An independent consultancy built on accuracy and discretion</h2>
          <div className="gold-rule mt-5" aria-hidden="true" />
          <p className="lead mt-5">PrimeEntry Consult is an independent U.S. immigration document preparation, documentation consulting and business plan writing brand. We help professionals, investors and entrepreneurs present their records and ideas clearly.</p>
          <p className="mt-4 leading-relaxed text-ink/80">We are not a law firm. We never determine eligibility or give legal strategy. We concentrate on what a great writer, researcher and organizer can do: make your documents accurate, consistent and easy to understand.</p>
          <ButtonLink to="/about" variant="dark" className="mt-8" arrow>More about us</ButtonLink>
        </Reveal>
        <Reveal delay={120}>
          <div className="card p-8 sm:p-10">
            <h3 className="font-serif text-2xl font-semibold text-navy">What we stand for</h3>
            <ul className="mt-6 space-y-4">
              {['Accuracy: every statement traces back to a record you supplied', 'Professionalism: consistent structure, tone and formatting', 'Confidentiality: your information is used only for your project', 'Transparency: clear scope, timelines and limits'].map((t) => (
                <li key={t} className="flex gap-3 leading-snug text-ink/85"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-700"><Check size={14} aria-hidden="true" strokeWidth={2.5} /></span>{t}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
