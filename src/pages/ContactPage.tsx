import { Briefcase, Clock3 } from 'lucide-react';
import { PageHero } from '../components/ui/PageHero';
import { Section, SectionHeading } from '../components/ui/Section';
import { ContactChannels } from '../components/sections/ContactChannels';
import { ContactForm } from '../components/forms/ContactForm';
import { ButtonLink } from '../components/ui/Button';
import { LegalNotice } from '../components/ui/Notice';
import { site } from '../data/site';
import { usePageSeo } from '../hooks/usePageSeo';

export default function ContactPage() {
  usePageSeo('/contact');
  return (
    <>
      <PageHero crumbs={[{ label: 'Contact us' }]} eyebrow="Contact" title="Let's talk about your documentation" intro="Reach us through any channel below or send a message through the form." />
      <Section labelledBy="ch-t">
        <SectionHeading id="ch-t" eyebrow="Contact options" title="Choose the channel that suits you" />
        <ContactChannels />
      </Section>
      <Section tone="paper" labelledBy="msg-t">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div><p className="eyebrow mb-3">Send a message</p><h2 id="msg-t" className="h-section">Write to us</h2><div className="gold-rule mt-5" aria-hidden="true" /></div>
            <div className="card p-6"><div className="flex gap-3"><Clock3 aria-hidden="true" className="mt-0.5 shrink-0 text-gold-700" size={22} strokeWidth={1.6} /><div><h3 className="font-serif text-lg font-semibold text-navy">General response information</h3><p className="mt-1 text-sm leading-relaxed text-ink/75">{site.responseInfo}</p></div></div></div>
            <div className="card p-6"><div className="flex gap-3"><Briefcase aria-hidden="true" className="mt-0.5 shrink-0 text-gold-700" size={22} strokeWidth={1.6} /><div><h3 className="font-serif text-lg font-semibold text-navy">Business inquiries</h3><p className="mt-1 text-sm leading-relaxed text-ink/75">Attorneys, firms, HR teams and business partners are welcome to ask about collaboration. Choose <em>Business inquiry</em> as the topic and tell us a little about your needs.</p></div></div></div>
            <div className="card p-6"><h3 className="font-serif text-lg font-semibold text-navy">Want to schedule a call?</h3><p className="mt-1 text-sm leading-relaxed text-ink/75">Use the consultation request form to suggest a date and time.</p><ButtonLink to="/book-consultation" className="mt-4" small arrow>Request a consultation</ButtonLink></div>
          </div>
          <div className="lg:col-span-7"><ContactForm /></div>
        </div>
        <LegalNotice className="mt-14" />
      </Section>
    </>
  );
}
