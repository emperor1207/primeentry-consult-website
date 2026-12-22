import type { Post } from '../types';

/**
 * Editorial articles with general writing and organization guidance only: no regulations, filing deadlines, fees or approval
 * statistics. They are not legal advice.
 */
export const postCategories = ['Business Planning', 'Financial Modeling', 'Documentation Best Practices', 'Professional Profile Presentation', 'Market Research', 'Evidence Organization'] as const;

export const posts: Post[] = [
  {
    slug: 'what-makes-a-business-plan-credible',
    title: 'What Makes a Business Plan Credible to a Reader',
    category: 'Business Planning',
    excerpt: 'Credibility comes from specifics, sources and consistency, not from length or polish alone.',
    readingMinutes: 4, status: 'published',
    body: [
      { heading: 'Start with the reader', paragraphs: ['Every business plan is read by someone with a question: Is this business real? Is it realistic? Is the owner prepared? Write the plan so that each section answers one of those questions directly.'] },
      { heading: 'Be specific', paragraphs: ['Vague statements such as "a large and growing market" persuade no one. Name the customer, describe the offer, state the price and explain how the first customers will be reached. Where you give a number, say where it came from.'] },
      { heading: 'Keep the story consistent', paragraphs: ['The marketing plan, staffing plan and financial projections should describe the same business. If the plan says the company will hire four people in year one, the payroll line should reflect it. Inconsistencies reduce trust faster than modest numbers do.'] },
      { heading: 'Explain assumptions', paragraphs: ['A short, plain-language list of assumptions lets a reader understand how the numbers were built. It also helps you defend them.'] },
    ],
  },
  {
    slug: 'building-transparent-five-year-projections',
    title: 'Building Five-Year Projections That Are Easy to Follow',
    category: 'Financial Modeling',
    excerpt: 'A good projection model is transparent: every number traces back to a stated assumption.',
    readingMinutes: 5, status: 'published',
    body: [
      { heading: 'Separate assumptions from calculations', paragraphs: ['Keep a single assumptions section for pricing, volumes, costs, payroll and funding. Statements then calculate from that section, so changing one assumption updates everything consistently.'] },
      { heading: 'Make the three statements agree', paragraphs: ['Income, cash-flow and balance-sheet projections should reconcile with each other. A reviewer who sees profit in one table and a shrinking cash balance in another will want an explanation. Include one.'] },
      { heading: 'Show a break-even view', paragraphs: ['A simple break-even summary helps readers see when the business is expected to cover its costs under your assumptions. Label it as an estimate, not a promise.'] },
      { heading: 'State the limits', paragraphs: ['Projections are estimates. Say so, and explain what could make results differ, such as slower customer growth or higher costs.'] },
    ],
  },
  {
    slug: 'writing-clear-personal-statements',
    title: 'Writing a Clear and Truthful Personal Statement',
    category: 'Professional Profile Presentation',
    excerpt: 'Strong statements are specific, accurate and written in your own voice.',
    readingMinutes: 4, status: 'published',
    body: [
      { heading: 'Use concrete examples', paragraphs: ['Instead of saying you are experienced, describe a project, what you did, and what changed as a result. Concrete examples are easier to understand and easier to verify.'] },
      { heading: 'Stay accurate', paragraphs: ['Only include statements you can support with records. Overstating accomplishments creates risk and undermines the parts of your story that are true.'] },
      { heading: 'Keep your voice', paragraphs: ['A statement should sound like you. Editing support can improve structure and clarity, but the facts and perspective must be yours.'] },
      { heading: 'Check for consistency', paragraphs: ['Dates, titles and descriptions should match your CV and other documents. Create a one-page timeline and check every document against it.'] },
    ],
  },
  {
    slug: 'a-practical-checklist-for-organizing-documents',
    title: 'A Practical Checklist for Organizing a Large Document Package',
    category: 'Documentation Best Practices',
    excerpt: 'Consistent naming, numbering and indexing save hours and prevent avoidable mistakes.',
    readingMinutes: 4, status: 'published',
    body: [
      { heading: 'Decide on a structure first', paragraphs: ['Agree the order of your documents before you start collecting them. If you work with an attorney, ask what structure they prefer.'] },
      { heading: 'Name files consistently', paragraphs: ['Use a predictable pattern, such as a number followed by a short description. Avoid names like "final_v3_new".'] },
      { heading: 'Build the index as you go', paragraphs: ['An index created at the end is easy to get wrong. Add each document to the index as soon as it is finalized, with its title and a one-line description.'] },
      { heading: 'Do a last read-through', paragraphs: ['Before sharing a package, check that every reference in the text points to a document that exists and that nothing sensitive was included by mistake.'] },
    ],
  },
  {
    slug: 'how-to-research-a-market-section',
    title: 'How to Research a Market Section Without Guesswork',
    category: 'Market Research',
    excerpt: 'Use reputable public sources, cite them, and be clear about what is an estimate.',
    readingMinutes: 5, status: 'published',
    body: [
      { heading: 'Start with a precise question', paragraphs: ['Instead of "Is there a market?" ask who your customers are, where they are located, what they currently use and what they pay.'] },
      { heading: 'Prefer primary and official sources', paragraphs: ['Government statistics, industry associations and company filings are generally more reliable than blogs. Record the title, publisher and date of each source.'] },
      { heading: 'Compare competitors fairly', paragraphs: ['A simple table of competitors, offers, prices and positioning shows readers you understand the landscape and where your business fits.'] },
      { heading: 'Mark estimates clearly', paragraphs: ['If a figure is your own estimate, say so and explain how you reached it.'] },
    ],
  },
  {
    slug: 'mapping-evidence-to-claims',
    title: 'Mapping Evidence to Claims: A Simple Method',
    category: 'Evidence Organization',
    excerpt: 'A two-column mapping of statements to supporting records makes any record easier to review.',
    readingMinutes: 4, status: 'published',
    body: [
      { heading: 'List your claims', paragraphs: ['Write each factual statement from your documents as a short line. Keep claims separate rather than combined.'] },
      { heading: 'Attach the proof', paragraphs: ['Next to each claim, list the document that supports it and the page where the proof appears. If no record exists, mark the claim for review rather than leaving it in the document.'] },
      { heading: 'Look for gaps and overlaps', paragraphs: ['The table quickly shows which claims lack support and which records are never used. Decide whether to gather more evidence or revise the statement.'] },
      { heading: 'Review with a professional', paragraphs: ['Which claims matter and how to present them is a legal-strategy question. Review your mapping with a licensed attorney if you are preparing an immigration filing.'] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
