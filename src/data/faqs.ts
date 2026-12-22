import type { Faq } from '../types';

export const generalFaqs: Faq[] = [
  { q: 'Is PrimeEntry Consult a law firm?', a: 'No. PrimeEntry Consult is an independent document preparation, documentation consulting and business-plan writing service. We are not attorneys and do not provide legal advice, legal strategy, eligibility determinations or representation.' },
  { q: 'What do you actually prepare?', a: 'Written and organized supporting documents: proposed endeavor and personal statements, business and professional plans, five-year financial projections, market analysis, exhibit indexes, evidence inventories and drafts of support letters for signer review.' },
  { q: 'Can you tell me which visa category is right for me?', a: 'No. Choosing a category is a legal question. Please speak with a licensed immigration attorney or accredited representative. Once you have decided, we can help prepare the documents.' },
  { q: 'Do you guarantee approval?', a: 'No one can. Decisions are made solely by government authorities. Our historical portfolio figures are reported for transparency only and do not predict future results.' },
  { q: 'Will you submit my petition or speak to USCIS for me?', a: 'No. We do not file, represent or communicate with agencies on your behalf.' },
  { q: 'How does a consultation work?', a: 'You send a short, non-sensitive request. We reply to confirm a time and discuss scope. A request is not a confirmed booking until you receive a written confirmation from us.' },
  { q: 'What information should I NOT send through the website?', a: 'Please never send passport numbers, immigration forms, Social Security numbers, bank or card details, or other sensitive identity records through the website forms. After scope is agreed we arrange a suitable way to exchange source documents.' },
  { q: 'Do you write recommendation or expert-opinion letters?', a: 'We can prepare drafts from information the signer provides. The signer must review, edit and confirm that every statement is accurate and written in their own judgment before signing. We never create credentials, facts or signatures.' },
  { q: 'How long does a project take?', a: 'It depends on scope and the quality of the information provided. We agree a timeline in writing before work begins.' },
  { q: 'How is my information protected?', a: 'We collect only what is needed to respond to your request, we do not log message contents, and we arrange an appropriate channel for any source documents. See our Privacy Policy for details.' },
  { q: 'Do you offer revisions?', a: 'Yes. Reasonable revisions within the agreed scope are included. The scope and number of revision rounds are set out in your engagement agreement.' },
];

export const homeFaqs: Faq[] = [generalFaqs[0], generalFaqs[2], generalFaqs[3], generalFaqs[5]];
