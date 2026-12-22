import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ShieldCheck } from 'lucide-react';
import type { SampleDoc } from '../../types';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { cn } from '../../lib/cn';

/**
 * Image-only preview dialog. There is no PDF behind it and no download control. Pages are redacted + watermarked at build
 * time. Right-click, drag and print are discouraged in the UI (a determined person can still screenshot a low-res,
 * watermarked image, which is why the watermark is baked into the pixels).
 */
export function SampleViewer({ sample, onClose }: { sample: SampleDoc; onClose: () => void }) {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  const last = sample.pages.length - 1;
  const go = (n: number) => { setI(Math.max(0, Math.min(last, n))); scroller.current?.scrollTo({ top: 0 }); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  return (
    <div className="sample-viewer fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-0 backdrop-blur-sm sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="viewer-title" className="flex h-full w-full max-w-5xl flex-col overflow-hidden bg-white shadow-lift sm:h-[92vh] sm:rounded-xl">
        <div className="flex items-start justify-between gap-4 border-b border-navy/10 px-5 py-4">
          <div>
            <p className="eyebrow">{sample.category} &middot; {sample.documentType}</p>
            <h2 id="viewer-title" className="mt-1 font-serif text-xl font-semibold text-navy">{sample.title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close preview" className="rounded-md p-2 text-navy hover:bg-paper"><X aria-hidden="true" size={22} /></button>
        </div>
        <div className="flex items-center gap-2 border-b border-gold/30 bg-[#FBF7EE] px-5 py-2.5 text-xs text-ink/80">
          <ShieldCheck aria-hidden="true" size={16} className="shrink-0 text-gold-700" />
          <p>Preview only. Identifying details are redacted, pages are watermarked, and the document cannot be downloaded. Showing {sample.pages.length} excerpt page{sample.pages.length > 1 ? 's' : ''}.</p>
        </div>
        <div ref={scroller} className="min-h-0 flex-1 overflow-auto bg-[#E8EBF0] p-3 sm:p-6" onContextMenu={(e) => e.preventDefault()}>
          <img key={i} src={sample.pages[i]} alt={`${sample.title}, preview page ${i + 1} of ${sample.pages.length} (redacted and watermarked)`} draggable={false}
            className="sample-image mx-auto h-auto w-full max-w-3xl bg-white shadow-lift" />
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-navy/10 px-4 py-3">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => go(i - 1)} disabled={i === 0}><ChevronLeft aria-hidden="true" size={16} /> Previous</button>
          <div className="flex items-center gap-1.5" role="group" aria-label="Choose page">
            {sample.pages.map((_, n) => (
              <button key={n} type="button" onClick={() => go(n)} aria-label={`Page ${n + 1}`} aria-current={n === i ? 'page' : undefined}
                className={cn('h-2.5 rounded-full transition-all', n === i ? 'w-7 bg-gold' : 'w-2.5 bg-navy/25 hover:bg-navy/50')} />
            ))}
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => go(i + 1)} disabled={i === last}>Next <ChevronRight aria-hidden="true" size={16} /></button>
        </div>
        <p className="sr-only" aria-live="polite">Page {i + 1} of {sample.pages.length}</p>
      </div>
    </div>
  );
}
