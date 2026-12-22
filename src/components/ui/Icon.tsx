import {
  Landmark, Award, Sparkles, Clapperboard, Building2, Network, Briefcase, GraduationCap, Handshake, FileSearch,
  BookOpenText, Compass, LineChart, Search, ClipboardCheck, ListChecks, FolderOpen, PenLine, ShieldCheck, Lock,
  Scale, Eye, FileText, Layers, MessageSquareText, type LucideProps,
} from 'lucide-react';
import type { ComponentType } from 'react';

const map: Record<string, ComponentType<LucideProps>> = {
  Landmark, Award, Sparkles, Clapperboard, Building2, Network, Briefcase, GraduationCap, Handshake, FileSearch,
  BookOpenText, Compass, LineChart, Search, ClipboardCheck, ListChecks, FolderOpen, PenLine, ShieldCheck, Lock,
  Scale, Eye, FileText, Layers, MessageSquareText,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name] ?? FileText;
  return <C aria-hidden="true" strokeWidth={1.6} {...props} />;
}
