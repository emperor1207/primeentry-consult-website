import type { RefObject } from 'react';

export function ErrorSummary({ innerRef, errors, message, labels }: { innerRef: RefObject<HTMLDivElement>; errors: Record<string, string>; message: string; labels: Record<string, string> }) {
  const keys = Object.keys(errors);
  if (!keys.length && !message) return <div ref={innerRef} tabIndex={-1} className="sr-only" />;
  return (
    <div ref={innerRef} tabIndex={-1} role="alert" className="rounded-lg border border-red-700/40 bg-red-50 p-4 text-sm text-red-900 outline-none focus:ring-2 focus:ring-red-700">
      {message && <p className="font-semibold">{message}</p>}
      {keys.length > 0 && (<>
        <p className="font-semibold">Please fix the following {keys.length === 1 ? 'item' : 'items'}:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">{keys.map((k) => <li key={k}>{labels[k] ? `${labels[k]}: ` : ''}{errors[k]}</li>)}</ul>
      </>)}
    </div>
  );
}
