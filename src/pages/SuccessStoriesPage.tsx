import { Link } from 'react-router-dom';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { CtaBand } from '../components/ui/CtaBand';
import { LegalNotice, WarningNotice } from '../components/ui/Notice';
import { NoticesGallery } from '../components/sections/NoticesGallery';
import { successStories } from '../data/successStories';
import { samples } from '../data/samples';
import { usePageSeo } from '../hooks/usePageSeo';

const Block = ({ h, children }: { h: string; children: React.ReactNode }) => (<div><h4 className="text-xs font-semibold uppercase tracking-widest text-gold-700">{h}</h4><div className="mt-1.5 leading-relaxed text-ink/85">{children}</div></div>);

export default function SuccessStoriesPage() {
  usePageSeo('/success-stories');
  return (
    <>
      <PageHero crumbs={[{ label: 'Success stories' }]} eyebrow="Client success stories" title="Case studies, told accurately" intro="Each case study describes the real documentation challenge, the work PrimeEntry Consult performed and what we delivered. We never imply that documentation guarantees approval." />
      <Section labelledBy="cs-t">
        <h2 id="cs-t" className="sr-only">Case studies</h2>
        <ul className="space-y-8">{successStories.map((s) => {
          const related = (s.samples ?? []).map((id) => samples.find((x) => x.id === id)).filter(Boolean) as typeof samples;
          return (
            <li key={s.id}><Reveal><article className="card overflow-hidden">
              <div className="bg-navy p-7 text-white sm:p-9"><p className="eyebrow !text-gold-300">{s.category}</p><h3 className="mt-2 font-serif text-2xl font-semibold !text-white sm:text-3xl">{s.title}</h3></div>
              <div className="grid gap-7 p-7 sm:p-9 lg:grid-cols-2">
                <Block h="Professional background (anonymized)"><p>{s.background}</p></Block>
                <Block h="Initial documentation challenge"><p>{s.challenge}</p></Block>
                <Block h="Work performed by PrimeEntry Consult"><ul className="list-disc space-y-1.5 pl-5">{s.workPerformed.map((w) => <li key={w}>{w}</li>)}</ul></Block>
                <Block h="Deliverables supplied"><ul className="list-disc space-y-1.5 pl-5">{s.deliverables.map((w) => <li key={w}>{w}</li>)}</ul></Block>
                <div className="lg:col-span-2"><Block h={s.outcomeLabel}><p>{s.outcome}</p></Block></div>
                {related.length > 0 && <div className="lg:col-span-2 border-t border-navy/10 pt-5"><p className="text-sm font-semibold text-navy">See the documents (redacted previews)</p><ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1.5">{related.map((r) => <li key={r.id}><Link className="link-arrow text-sm" to={`/work-samples?sample=${r.id}`}>{r.documentType} &rarr;</Link></li>)}</ul></div>}
              </div></article></Reveal></li>);
        })}</ul>
      </Section>
      <Section tone="paper" labelledBy="notice-t">
        <SectionHeading id="notice-t" eyebrow="Approval notices" title="Approval notices from our portfolio" intro="Notices received across visa categories. Names, addresses, receipt numbers, barcodes and legal-counsel details are covered to protect confidentiality." />
        <NoticesGallery />
        <WarningNotice className="mt-10">Approval notices show decisions made by USCIS on each filing. They are not a promise of any result, and they do not describe how much of any filing was prepared by PrimeEntry Consult. Historical outcomes do not guarantee future approvals.</WarningNotice>
      </Section>
      <Section labelledBy="std-t">
        <SectionHeading id="std-t" eyebrow="Our standards" title="How we write about client results" />
        <div className="grid gap-5 md:grid-cols-3">
          {[['Anonymized', 'Names, employers and identifiers are removed or generalized in every case study.'], ['Accurate about our role', 'We describe the documents we prepared, not the government decision, which is made solely by the authority.'], ['Honest about outcomes', 'An outcome appears only where a document supports it, and results are never presented as typical or guaranteed.']].map(([h, p], i) => (
            <Reveal key={h} delay={i * 80} className="h-full"><div className="card h-full p-7"><h3 className="font-serif text-xl font-semibold text-navy">{h}</h3><p className="mt-2 text-ink/75">{p}</p></div></Reveal>))}
        </div>
        <LegalNotice className="mt-10" />
      </Section>
      <CtaBand />
    </>
  );
}
