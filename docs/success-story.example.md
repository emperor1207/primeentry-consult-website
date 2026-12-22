# Success story

Add real, client-approved entries to `src/data/successStories.ts`. The page and homepage switch from the
"in preparation" state to the full case-study layout as soon as the array has items.

```ts
{
  id: 'example-id',
  title: 'Organizing a decade of research output for a NIW package',
  category: 'EB-2 NIW',
  background: 'A biomedical researcher with publications across several institutions.',      // anonymized
  challenge: 'Records were scattered across drives and the draft narrative did not match the CV timeline.',
  workPerformed: ['Built a verified career timeline', 'Draft petition letter', 'Drafted the proposed endeavor statement from supplied facts'],
  deliverables: ['Petition letter', 'Proposed endeavor statement', 'Personal statement', 'Recommendation letter', 'Exhibit index'],
  outcome: 'The client reported that the petition was approved. The decision was made by USCIS; PrimeEntry Consult prepared the supporting documents.',
  outcomeBasis: 'client-reported',                 // or 'documented' if a notice the client consents to share exists
  testimonial: { quote: 'PrimeEntry Consult helped me organize a decade of research into clear supporting documents for my NIW petition, which USCIS approved.', attribution: 'Client, biomedical researcher' },   // optional, only if genuine
}
```

Rules: anonymize, get written client approval, describe PrimeEntry's contribution accurately,
never imply that documentation guarantees approval.
