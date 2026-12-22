import { Link } from 'react-router-dom';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';
import { successStories } from '../../data/successStories';

export function SuccessStoriesPreview() {
  const list = successStories.slice(0, 3);
  return (
    <Section labelledBy="stories-title">
      <SectionHeading id="stories-title" eyebrow="Client success stories" title="Case studies, told accurately" intro="What the challenge was, what we actually did and what we delivered, without promising approval." />
      <div className="grid gap-6 lg:grid-cols-3">{list.map((s, i) => (
        <Reveal key={s.id} delay={i * 80} className="h-full"><article className="card card-hover flex h-full flex-col p-7"><p className="eyebrow">{s.category}</p><h3 className="mt-2 font-serif text-xl font-semibold text-navy">{s.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{s.challenge}</p><Link to="/success-stories" className="link-arrow mt-5 text-sm">Read the case study &rarr;</Link></article></Reveal>))}</div>
      <div className="mt-10 text-center"><ButtonLink to="/success-stories" variant="secondary" arrow>All case studies and approval notices</ButtonLink></div>
    </Section>
  );
}
