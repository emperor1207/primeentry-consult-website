import type { Step } from '../types';

export const processSteps: (Step & { detail: string[] })[] = [
  { title: 'Consultation request', text: 'Share your goal and the documents you need, without sensitive records.',
    detail: ['Complete the short request form or message us', 'Describe your goal in a few sentences', 'Do not send passports, immigration forms, SSNs or bank records'] },
  { title: 'Scope and agreement', text: 'We confirm what we can prepare, what we cannot, and the timeline.',
    detail: ['Written scope and deliverables', 'Clear statement that we are a non-attorney service', 'Timeline and revision terms agreed before work starts'] },
  { title: 'Secure information intake', text: 'Source materials are exchanged through a channel we arrange with you.',
    detail: ['Structured questions about your background or business', 'Document checklist tailored to the project', 'Gaps and inconsistencies flagged for your confirmation'] },
  { title: 'Research and drafting', text: 'We write from your verified facts and, where relevant, sourced market research.',
    detail: ['No invented facts, credentials or figures', 'Consistent terminology and formatting', 'Sources cited for research content'] },
  { title: 'Review and revisions', text: 'You check every draft for accuracy and request changes.',
    detail: ['You confirm each factual statement', 'Revisions within the agreed scope', 'Attorney review is strongly encouraged for immigration filings'] },
  { title: 'Final delivery', text: 'Final documents arrive organized, indexed and consistently formatted.',
    detail: ['Final files in agreed formats', 'Exhibit index and checklist where included', 'You remain responsible for filing decisions'] },
];
