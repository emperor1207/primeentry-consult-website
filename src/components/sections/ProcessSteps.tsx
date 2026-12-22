import { processSteps } from '../../data/process';
import { Reveal } from '../ui/Reveal';

export function ProcessSteps({ detailed }: { detailed?: boolean }) {
  return (
    <ol className={detailed ? 'space-y-6' : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'}>
      {processSteps.map((s, i) => (
        <li key={s.title}>
          <Reveal delay={i * 70} className="h-full">
            <div className={`card h-full p-7 ${detailed ? 'grid gap-5 sm:grid-cols-[auto,1fr] sm:p-8' : ''}`}>
              <span className="font-serif text-5xl font-semibold leading-none text-gold-600" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="mt-3 font-serif text-xl font-semibold text-navy sm:mt-0"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
                <p className="mt-2 text-ink/75">{s.text}</p>
                {detailed && <ul className="mt-4 space-y-1.5 text-sm text-ink/80">{s.detail.map((d) => <li key={d} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />{d}</li>)}</ul>}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
