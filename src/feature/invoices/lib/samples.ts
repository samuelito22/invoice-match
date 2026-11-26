// The sample PDFs in public/samples. Client-safe: the sample picker uses it too.
// Each is built to hit a different matcher outcome against the seed data.
export const SAMPLES = [
  {
    name: 'clean-invoice',
    label: 'Clean invoice',
    description:
      'Acme, PO-1001. Prices and quantities match what was ordered and received.',
    outcome: 'Approved automatically',
  },
  {
    name: 'price-and-qty',
    label: 'Price and quantity',
    description:
      'Acme, PO-1042. Billed £52 per chair against £50 agreed, and 100 chairs against 95 received.',
    outcome: 'Needs review: price variance, quantity not received',
  },
  {
    name: 'missing-po',
    label: 'Missing PO',
    description: 'Bolt Ltd, cites PO-9999, which does not exist.',
    outcome: 'Needs review: PO not found',
  },
] as const;

export type SampleName = (typeof SAMPLES)[number]['name'];
