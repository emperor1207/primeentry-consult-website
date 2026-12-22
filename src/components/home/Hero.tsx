import { ShieldCheck, FileCheck2, Lock } from 'lucide-react';
import { ButtonLink } from '../ui/Button';
import { site } from '../../data/site';

const chips = [{ i: ShieldCheck, t: 'Independent & non-attorney' }, { i: Lock, t: 'Confidential by design' }, { i: FileCheck2, t: 'Accuracy-first writing' }];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <div className="pattern-grid absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy-950 via-navy to-navy-800" aria-hidden="true" />
      <div className="absolute -left-40 top-1/3 -z-10 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="container-x grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:py-28">
        <div className="animate-fade-up lg:col-span-7">
          <p className="eyebrow mb-5">Immigration documentation &amp; business plan consulting</p>
          <h1 id="hero-title" className="h-display !text-white">Exceptional Ambitions.<br /><span className="text-gold-300">Exceptional Documentation.</span></h1>
          <p className="lead mt-7 max-w-xl">{site.name} is an independent documentation consultancy. We turn your professional record and business ideas into clear, accurate, beautifully organized documents: petition narratives, business plans, five-year financial projections and indexed evidence.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink to="/book-consultation" arrow>Book a Consultation</ButtonLink>
            <ButtonLink to="/work-samples" variant="light">View Work Samples</ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/80">
            {chips.map(({ i: I, t }) => <li key={t} className="flex items-center gap-2"><I aria-hidden="true" size={18} className="text-gold-300" strokeWidth={1.6} />{t}</li>)}
          </ul>
        </div>
        <div className="relative hidden lg:col-span-5 lg:block" aria-hidden="true">
          <div className="relative mx-auto h-[28rem] w-full max-w-md">
            <img src="/samples/financial-projections/cover.webp" alt="" width={520} height={293} className="absolute -right-4 top-2 w-72 -rotate-[5deg] rounded-md shadow-lift ring-1 ring-white/20" />
            <img src="/samples/eb1a-evidence-mapping/cover.webp" alt="" width={520} height={673} className="absolute left-0 top-24 w-60 rotate-[-4deg] rounded-md shadow-lift ring-1 ring-white/20" />
            <img src="/samples/niw-petition-letter/cover.webp" alt="" width={520} height={673} className="absolute bottom-0 right-6 w-64 rotate-[3deg] rounded-md shadow-lift ring-1 ring-white/25" />
            <div className="absolute -bottom-2 left-2 rounded-lg border border-gold/50 bg-navy/90 px-4 py-3 text-xs text-white/85 shadow-lift backdrop-blur"><span className="font-semibold text-gold-300">Redacted &amp; watermarked</span><br />preview samples only</div>
          </div>
        </div>
      </div>
    </section>
  );
}
