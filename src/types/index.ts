export interface Faq { q: string; a: string }
export interface Step { title: string; text: string }

export type ServiceGroup = 'immigration' | 'documentation';

export interface Service {
  slug: string;
  /** Override the default /services/:slug route (used for dedicated pages such as /business-plans). */
  path?: string;
  group: ServiceGroup;
  shortName: string;
  title: string;
  /** Lucide icon key – resolved in components/ui/Icon.tsx */
  icon: string;
  tagline: string;
  summary: string;
  intro: string;
  audience: string[];
  documentationNeeds: string[];
  writingScope: string[];
  workProducts: string[];
  process?: Step[];
  faqs: Faq[];
  /** Sample categories used to pick "Related sample documents" */
  sampleCategories: string[];
  extras?: { title: string; intro?: string; items: string[] }[];
  seoDescription: string;
}

export interface SampleDoc {
  id: string;
  category: string;
  documentType: string;
  title: string;
  description: string;
  cover: string;
  pages: string[];
  redactions: number;
  leftover: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  country?: string;
  quote: string;
  rating: number;
  category: string;
  /** Present only for reviews that were left on a third-party platform and have a screenshot */
  source?: 'Fiverr';
  screenshot?: string;
}

export interface SuccessStory {
  id: string;
  title: string;
  category: string;
  background: string;
  challenge: string;
  workPerformed: string[];
  deliverables: string[];
  outcomeLabel: string;
  outcome: string;
  /** Ids of the sample documents in the gallery that show this work */
  samples?: string[];
}

export interface ApprovalNotice { id: string; title: string; caption: string; image: string }

export interface Post {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readingMinutes: number;
  status: 'draft' | 'published';
  body: { heading?: string; paragraphs: string[] }[];
}

export interface Stat { value: number; decimals?: number; suffix?: string; label: string; note?: string }

export type ConsultationPayload = {
  name: string;
  email: string;
  service: string;
  description: string;
  contactMethod: 'email' | 'whatsapp';
  date: string;
  time: string;
  timezone: string;
  consent: boolean;
};
export type ContactPayload = {
  name: string;
  email: string;
  topic: string;
  message: string;
  consent: boolean;
};
export type FormKind = 'consultation' | 'contact';
export type FieldErrors<T> = Partial<Record<keyof T, string>>;
