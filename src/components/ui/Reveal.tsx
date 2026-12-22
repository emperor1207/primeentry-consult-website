import type { ElementType, ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import { cn } from '../../lib/cn';

/** Subtle fade-up on scroll. Content is visible by default without JS and for reduced-motion users. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className }: { children: ReactNode; delay?: number; as?: ElementType; className?: string }) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={cn('reveal', inView && 'is-visible', className)} style={{ ['--d' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
