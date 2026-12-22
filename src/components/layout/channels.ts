import { AtSign, Briefcase, Facebook, Instagram, Mail, MessageCircle, type LucideIcon } from 'lucide-react';
import { site } from '../../data/site';

export interface Channel { id: string; label: string; value: string; href: string; icon: LucideIcon; external: boolean; blurb: string }

/** Single source for every contact channel (configurable through src/data/site.ts and VITE_* variables). */
export const channels: Channel[] = [
  { id: 'email', label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail, external: false, blurb: 'Best for project details and attachments after scope is agreed.' },
  { id: 'whatsapp', label: 'WhatsApp', value: site.whatsapp.display, href: site.whatsapp.url, icon: MessageCircle, external: true, blurb: 'Quick questions and scheduling.' },
  { id: 'facebook', label: 'Facebook', value: 'PrimeEntry Consult', href: site.social.facebook, icon: Facebook, external: true, blurb: 'Follow updates and send a message.' },
  { id: 'instagram', label: 'Instagram', value: site.social.instagramHandle, href: site.social.instagram, icon: Instagram, external: true, blurb: 'Insights and behind-the-scenes updates.' },
  { id: 'threads', label: 'Threads', value: site.social.threadsHandle, href: site.social.threads, icon: AtSign, external: true, blurb: 'Short updates and conversations.' },
  { id: 'upwork', label: 'Upwork', value: 'View our Upwork profile', href: site.social.upwork, icon: Briefcase, external: true, blurb: 'See verified client reviews and work history.' },
];
