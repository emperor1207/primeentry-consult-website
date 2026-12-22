import { services, servicePath } from './services';
import { posts } from './posts';

/** Pure data used (1) by the app for per-page SEO and (2) by the Vite plugin to pre-generate head tags, sitemap and robots. */
export interface RouteMeta { path: string; title: string; description: string; noindex?: boolean }

const BRAND = 'PrimeEntry Consult';

export const staticRoutes: RouteMeta[] = [
  { path: '/', title: `${BRAND} | Immigration Documentation & Business Plan Consulting`, description: 'Independent immigration documentation, professional writing, five-year financial projections and business plan consulting. Premium, accurate, confidential. Not a law firm.' },
  { path: '/about', title: `About Us | ${BRAND}`, description: 'Meet PrimeEntry Consult: an independent U.S. immigration document preparation and business plan writing brand built on accuracy, professionalism and client confidentiality.' },
  { path: '/services', title: `Our Services | ${BRAND}`, description: 'Documentation support for EB-2 NIW, EB-1A, O-1A, O-1B, E-2, L-1A, H-1B, F-1, TN and RFE/NOID, plus business plans, financial projections and evidence indexing.' },
  { path: '/work-samples', title: `Work Samples | ${BRAND}`, description: 'Browse 130+ redacted, watermarked previews of petition letters, business plans, personal statements, expert opinions and financial projections prepared by PrimeEntry Consult.' },
  { path: '/testimonials', title: `Client Testimonials | ${BRAND}`, description: 'Testimonials from clients of PrimeEntry Consult about immigration documentation, RFE support and business plans.' },
  { path: '/success-stories', title: `Client Success Stories | ${BRAND}`, description: 'Client case studies and approval notices from PrimeEntry Consult. We describe the work performed accurately and never guarantee government approval.' },
  { path: '/process', title: `Our Process | ${BRAND}`, description: 'A clear six-step documentation process from consultation request to final delivery, with confidentiality and accuracy at every stage.' },
  { path: '/faq', title: `Frequently Asked Questions | ${BRAND}`, description: 'Answers about our scope, what we can and cannot do, confidentiality, consultations and how we work.' },
  { path: '/insights', title: `Insights | ${BRAND}`, description: 'Articles on business planning, financial modeling, documentation best practices, market research and evidence organization.' },
  { path: '/book-consultation', title: `Request a Consultation | ${BRAND}`, description: 'Request a consultation with PrimeEntry Consult. Share your goal and preferred time. A request is confirmed only when we reply in writing.' },
  { path: '/contact', title: `Contact Us | ${BRAND}`, description: 'Contact PrimeEntry Consult by email, WhatsApp, Facebook, Instagram, Threads or Upwork, or send a message through the contact form.' },
  { path: '/privacy-policy', title: `Privacy Policy | ${BRAND}`, description: 'How PrimeEntry Consult handles personal information submitted through this website.' },
  { path: '/terms-of-service', title: `Terms of Service | ${BRAND}`, description: 'Terms for using the PrimeEntry Consult website and services.' },
  { path: '/legal-disclaimer', title: `Legal Disclaimer | ${BRAND}`, description: 'PrimeEntry Consult is not a law firm and does not provide legal advice, eligibility determinations or representation.' },
];

export const allRoutes = (): RouteMeta[] => [
  ...staticRoutes,
  ...services.map((s) => ({ path: servicePath(s), title: `${s.title} | ${BRAND}`, description: s.seoDescription })),
  ...posts.map((p) => ({ path: `/insights/${p.slug}`, title: `${p.title} | ${BRAND}`, description: p.excerpt, noindex: false })),
];

export const notFoundMeta: RouteMeta = { path: '/404', title: `Page not found | ${BRAND}`, description: 'The page you are looking for could not be found.', noindex: true };
