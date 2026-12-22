/**
 * Central, configurable business details. Anything contact-related can be overridden with VITE_* environment
 * variables (see .env.example) so links can change without touching components.
 * Nothing here is invented: no street address, phone landline, license numbers or staff names are listed.
 */
const env = import.meta.env;

const whatsappDigits = (env.VITE_WHATSAPP_NUMBER as string | undefined) || '12706454050';
const igUrl = (env.VITE_INSTAGRAM_URL as string | undefined) || 'https://www.instagram.com/primeentry1';

export const site = {
  name: 'PrimeEntry Consult',
  shortName: 'PrimeEntry',
  tagline: 'Exceptional Ambitions. Exceptional Documentation.',
  description:
    'Independent immigration documentation, professional writing, financial modeling and business plan consulting. PrimeEntry Consult is not a law firm and does not provide legal advice.',
  url: ((env.VITE_SITE_URL as string | undefined) || '').replace(/\/$/, ''),
  email: (env.VITE_CONTACT_EMAIL as string | undefined) || 'sulaimonhamzat16@gmail.com',
  bookingUrl: (env.VITE_BOOKING_URL as string | undefined) || '',
  whatsapp: {
    digits: whatsappDigits,
    display: '+1 (270) 645-4050',
    url: `https://wa.me/${whatsappDigits}?text=${encodeURIComponent('Hello PrimeEntry Consult, I would like to ask about your documentation services.')}`,
  },
  social: {
    facebook: (env.VITE_FACEBOOK_URL as string | undefined) || 'https://www.facebook.com/profile.php?id=61551004392163',
    instagram: igUrl,
    instagramHandle: '@primeentry1',
    threads: (env.VITE_THREADS_URL as string | undefined) || 'https://www.threads.net/@primeentry1',
    threadsHandle: '@primeentry1',
    upwork: (env.VITE_UPWORK_URL as string | undefined) || 'https://www.upwork.com/freelancers/~0164da7b69f0376f06',
  },
  responseInfo:
    'We aim to reply to written enquiries within one to two business days. Response times can vary, and a reply is not a confirmation of engagement.',
  lastUpdated: 'December 20, 2026',
} as const;

export const SHORT_DISCLAIMER =
  'PrimeEntry Consult is an independent document preparation and business-writing service. We are not a law firm, we are not attorneys, and we do not provide legal advice, legal strategy, eligibility determinations or representation before any government agency.';

export const OUTCOME_DISCLAIMER =
  'Document preparation does not guarantee approval or any particular decision. Immigration decisions are made solely by the relevant government authorities.';

export const SERVICE_DISCLAIMER =
  'PrimeEntry Consult prepares factual and business-writing support from information supplied by the client. We do not determine whether you qualify for any immigration category, advise on legal strategy, interpret regulations, or represent you before USCIS or any other agency. For eligibility questions and legal strategy, please consult a licensed immigration attorney or an accredited representative.';

export const mainNav = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Business Plans', to: '/business-plans' },
  { label: 'Work Samples', to: '/work-samples' },
  { label: 'Process', to: '/process' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
] as const;

export const footerGroups = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Process', to: '/process' },
      { label: 'Work Samples', to: '/work-samples' },
      { label: 'Client Testimonials', to: '/testimonials' },
      { label: 'Client Success Stories', to: '/success-stories' },
      { label: 'Insights', to: '/insights' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Book a Consultation', to: '/book-consultation' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms of Service', to: '/terms-of-service' },
      { label: 'Legal Disclaimer', to: '/legal-disclaimer' },
    ],
  },
] as const;
