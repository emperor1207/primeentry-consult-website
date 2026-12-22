import { useRef, useState, type RefObject } from 'react';
import { submitForm } from '../../lib/api';
import type { ConsultationPayload, ContactPayload, FormKind } from '../../types';
import type { Result } from '../../lib/validation';

export type Status = 'idle' | 'submitting' | 'sent' | 'error';

/** Shared client logic: validate -> submit -> focus the error summary. Success is shown ONLY after server confirmation. */
export function useFormSubmit<T extends ConsultationPayload | ContactPayload>(kind: FormKind, validate: (v: unknown) => Result<T>) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [hp, setHp] = useState('');
  const openedAt = useRef(Date.now());
  const summary: RefObject<HTMLDivElement> = useRef(null);

  const fail = (errs: Record<string, string>, msg = '') => {
    setErrors(errs); setMessage(msg); setStatus('error');
    requestAnimationFrame(() => summary.current?.focus());
  };

  const submit = async (values: unknown) => {
    const r = validate(values);
    if (!r.ok) return fail(r.errors as Record<string, string>);
    setStatus('submitting'); setErrors({}); setMessage('');
    const out = await submitForm(kind, r.data, { honeypot: hp, openedAt: openedAt.current });
    if (out.status === 'sent') { setStatus('sent'); return; }
    if (out.status === 'invalid') return fail(out.errors);
    fail({}, out.message);
  };
  const reset = () => { setStatus('idle'); setErrors({}); setMessage(''); openedAt.current = Date.now(); };
  return { status, errors, message, hp, setHp, submit, reset, summary };
}

