import { Section, SectionHeading } from '../ui/Section';
import { ContactChannels } from '../sections/ContactChannels';

export function ContactStrip() {
  return (
    <Section labelledBy="reach-title">
      <SectionHeading id="reach-title" eyebrow="Connect with us" title="Reach us where it suits you" intro="Choose any channel. Please keep sensitive records out of messages; we will arrange a suitable way to share documents once scope is agreed." />
      <ContactChannels />
    </Section>
  );
}
