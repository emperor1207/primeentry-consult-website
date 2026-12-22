import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { approvalNotices } from '../../data/notices';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { Reveal } from '../ui/Reveal';
import type { ApprovalNotice } from '../../types';

function Viewer({ n, onClose }: { n: ApprovalNotice; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/85 p-3 backdrop-blur-sm sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={n.title} className="flex max-h-full w-full max-w-3xl flex-col rounded-xl bg-white shadow-lift">
        <div className="flex items-start justify-between gap-4 border-b border-navy/10 px-5 py-4"><div><p className="font-serif text-xl font-semibold text-navy">{n.title}</p><p className="text-sm text-ink/70">{n.caption}</p></div><button type="button" onClick={onClose} aria-label="Close" className="rounded p-1.5 hover:bg-paper"><X aria-hidden="true" size={22} /></button></div>
        <div className="min-h-0 flex-1 overflow-auto bg-paper p-3"><img src={n.image} alt={`${n.title}: ${n.caption}. Names, addresses, receipt numbers and counsel details are covered.`} className="mx-auto h-auto w-full max-w-2xl" /></div>
      </div>
    </div>
  );
}

export function NoticesGallery() {
  const [open, setOpen] = useState<ApprovalNotice | null>(null);
  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {approvalNotices.map((n, i) => (
          <li key={n.id}>
            <Reveal delay={(i % 4) * 70} className="h-full">
              <button type="button" onClick={() => setOpen(n)} className="card card-hover group flex h-full w-full flex-col overflow-hidden text-left">
                <span className="block h-56 overflow-hidden bg-paper p-3"><img src={n.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain object-top transition duration-500 group-hover:scale-[1.03]" /></span>
                <span className="block p-5"><span className="block font-serif text-lg font-semibold text-navy">{n.title}</span>{' '}<span className="mt-1 block text-sm text-ink/70">{n.caption}</span></span>
              </button>
            </Reveal>
          </li>))}
      </ul>
      {open && <Viewer n={open} onClose={() => setOpen(null)} />}
    </>
  );
}
