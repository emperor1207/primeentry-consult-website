import { useId, type ReactNode, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

interface Base { label: string; error?: string; hint?: string; required?: boolean; className?: string }

function Wrap({ id, label, error, hint, required, className, children }: Base & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">{label}{required && <span aria-hidden="true" className="text-red-700"> *</span>}{required && <span className="sr-only"> (required)</span>}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink/65">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1.5 flex gap-1.5 text-sm font-medium text-red-800">{error}</p>}
    </div>
  );
}
const describe = (id: string, error?: string, hint?: string) => error ? `${id}-err` : hint ? `${id}-hint` : undefined;

export function TextField({ label, error, hint, required, className, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return <Wrap id={id} {...{ label, error, hint, required, className }}><input id={id} className="field-input" aria-invalid={!!error} aria-describedby={describe(id, error, hint)} aria-required={required} {...rest} /></Wrap>;
}
export function TextArea({ label, error, hint, required, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return <Wrap id={id} {...{ label, error, hint, required, className }}><textarea id={id} className="field-input min-h-32 resize-y" aria-invalid={!!error} aria-describedby={describe(id, error, hint)} aria-required={required} {...rest} /></Wrap>;
}
export function SelectField({ label, error, hint, required, className, options, placeholder, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[]; placeholder?: string }) {
  const id = useId();
  return (
    <Wrap id={id} {...{ label, error, hint, required, className }}>
      <select id={id} className="field-input" aria-invalid={!!error} aria-describedby={describe(id, error, hint)} aria-required={required} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </Wrap>
  );
}
export function CheckField({ label, error, children, ...rest }: { label?: string; error?: string; children: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div>
      <div className="flex items-start gap-3">
        <input id={id} type="checkbox" className="mt-1 h-5 w-5 rounded border-navy/40 text-gold-600 focus:ring-gold-500" aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...rest} />
        <label htmlFor={id} className="text-sm leading-relaxed text-ink/85">{children}</label>
      </div>
      {error && <p id={`${id}-err`} className={cn('mt-1.5 text-sm font-medium text-red-800')}>{error}</p>}
    </div>
  );
}

/** Hidden spam trap. Real users never see or reach it (aria-hidden, off-screen, tabIndex -1). */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Leave this field empty<input type="text" tabIndex={-1} autoComplete="off" name="company_website" value={value} onChange={(e) => onChange(e.target.value)} /></label>
    </div>
  );
}
