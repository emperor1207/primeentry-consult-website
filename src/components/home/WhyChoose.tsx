import { Section, SectionHeading } from '../ui/Section';
import { Icon } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';

const pillars = [
  { icon: 'ShieldCheck', title: 'Accuracy over embellishment', text: 'We write only from facts and records you provide, and we flag gaps and inconsistencies instead of papering over them.' },
  { icon: 'Scale', title: 'Honest, clear boundaries', text: 'We state plainly what we do and what requires an attorney. No eligibility opinions, no legal strategy, no guarantees.' },
  { icon: 'Lock', title: 'Confidentiality', text: 'Client matters are treated as confidential. Public forms never collect passports, forms or financial records.' },
  { icon: 'LineChart', title: 'Real financial depth', text: 'Five-year income, cash-flow and balance-sheet projections built on transparent, documented assumptions.' },
  { icon: 'Layers', title: 'Organized deliverables', text: 'Consistent formatting, numbered exhibits and indexes make a large record easy to review.' },
  { icon: 'MessageSquareText', title: 'Clear communication', text: 'A written scope up front, honest timelines and straightforward answers throughout the engagement.' },
];

export function WhyChoose() {
  return (
    <Section labelledBy="why-title">
      <SectionHeading id="why-title" eyebrow="Why PrimeEntry Consult" title="Professional documentation you can trust" align="center" />
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={(i % 3) * 80}>
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 text-gold-700"><Icon name={p.icon} size={26} /></span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/75">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
