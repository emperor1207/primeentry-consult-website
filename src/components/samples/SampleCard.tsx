import { Eye } from 'lucide-react';
import type { SampleDoc } from '../../types';

export function SampleCard({ sample, onPreview }: { sample: SampleDoc; onPreview: (s: SampleDoc) => void }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <button type="button" onClick={() => onPreview(sample)} aria-label={`Preview ${sample.title}`} className="relative block bg-paper p-5 text-left">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[15rem] overflow-hidden rounded-sm bg-white shadow-lift ring-1 ring-navy/10">
          <img src={sample.cover} alt={`Redacted cover preview of ${sample.title}`} loading="lazy" decoding="async" draggable={false} onContextMenu={(e) => e.preventDefault()}
            className="sample-image h-full w-full object-contain bg-white transition duration-500 group-hover:scale-[1.03]" />
        </div>
      </button>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{sample.category}</p>
        <h3 className="mt-2 font-serif text-xl font-semibold text-navy">{sample.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{sample.description}</p>
        <button type="button" onClick={() => onPreview(sample)} className="btn btn-secondary btn-sm mt-5 self-start"><Eye aria-hidden="true" size={16} /> Preview</button>
      </div>
    </article>
  );
}
