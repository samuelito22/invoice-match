import { describe, expect, it } from 'vitest';

import { matchInvoice, type MatchInput } from '@/feature/invoices/lib/matching';

// PO-1042: 100 chairs at £50, 95 received.
const po: NonNullable<MatchInput['po']> = {
  poNumber: 'PO-1042',
  supplierId: 'acme',
  lines: [{ sku: 'CHAIR-01', qtyOrdered: 100, unitPricePence: 5000 }],
};
const receipts: MatchInput['receipts'] = [
  { lines: [{ sku: 'CHAIR-01', qtyReceived: 60 }] },
  { lines: [{ sku: 'CHAIR-01', qtyReceived: 35 }] },
];

const run = (
  overrides: Partial<MatchInput> = {},
  lines = [{ sku: 'CHAIR-01', qty: 95, unitPricePence: 5000 }],
) =>
  matchInvoice({
    invoice: { supplierId: 'acme', lines },
    po,
    receipts,
    isDuplicate: false,
    ...overrides,
  });

const types = (r: ReturnType<typeof matchInvoice>) => r.map((e) => e.type);

describe('matchInvoice', () => {
  it('returns nothing for a clean match', () => {
    expect(run()).toEqual([]);
  });

  it('flags MISSING_PO and stops when the PO is unknown', () => {
    expect(types(run({ po: null }))).toEqual(['MISSING_PO']);
  });

  it('flags DUPLICATE_INVOICE', () => {
    expect(types(run({ isDuplicate: true }))).toEqual(['DUPLICATE_INVOICE']);
  });

  it('flags SUPPLIER_MISMATCH', () => {
    const r = run({
      invoice: {
        supplierId: 'bolt',
        lines: [{ sku: 'CHAIR-01', qty: 95, unitPricePence: 5000 }],
      },
    });
    expect(types(r)).toEqual(['SUPPLIER_MISMATCH']);
  });

  it('flags UNKNOWN_LINE for a SKU not on the PO', () => {
    const r = run({}, [{ sku: 'SKU-77', qty: 1, unitPricePence: 100 }]);
    expect(r).toEqual([
      expect.objectContaining({ type: 'UNKNOWN_LINE', sku: 'SKU-77' }),
    ]);
  });

  it('flags PRICE_VARIANCE over 2%, not within it', () => {
    expect(
      types(run({}, [{ sku: 'CHAIR-01', qty: 95, unitPricePence: 5100 }])),
    ).toEqual([]);
    const r = run({}, [{ sku: 'CHAIR-01', qty: 95, unitPricePence: 5200 }]);
    expect(r).toEqual([
      expect.objectContaining({
        type: 'PRICE_VARIANCE',
        expected: '£50.00',
        actual: '£52.00',
      }),
    ]);
  });

  it('flags QTY_NOT_RECEIVED against receipts summed across deliveries', () => {
    const r = run({}, [{ sku: 'CHAIR-01', qty: 100, unitPricePence: 5000 }]);
    expect(r).toEqual([
      expect.objectContaining({
        type: 'QTY_NOT_RECEIVED',
        expected: '95 received',
        actual: '100 billed',
      }),
    ]);
  });

  it('treats an unknown supplier (no id) as a mismatch', () => {
    const r = run({
      invoice: {
        supplierId: null,
        lines: [{ sku: 'CHAIR-01', qty: 95, unitPricePence: 5000 }],
      },
    });
    expect(r).toEqual([
      expect.objectContaining({
        type: 'SUPPLIER_MISMATCH',
        actual: 'Unknown supplier',
      }),
    ]);
  });

  it('flags a price under the PO by more than 2% too', () => {
    expect(
      types(run({}, [{ sku: 'CHAIR-01', qty: 95, unitPricePence: 4899 }])),
    ).toEqual(['PRICE_VARIANCE']);
  });

  it('flags every received quantity as zero when nothing arrived', () => {
    const r = run({ receipts: [] });
    expect(r).toEqual([
      expect.objectContaining({
        type: 'QTY_NOT_RECEIVED',
        expected: '0 received',
      }),
    ]);
  });

  it('reports a duplicate and a missing PO together', () => {
    expect(types(run({ po: null, isDuplicate: true }))).toEqual([
      'DUPLICATE_INVOICE',
      'MISSING_PO',
    ]);
  });

  it('checks price per line and flags unknown SKUs alongside known ones', () => {
    const r = run({}, [
      { sku: 'CHAIR-01', qty: 40, unitPricePence: 5000 },
      { sku: 'SKU-77', qty: 1, unitPricePence: 100 },
      { sku: 'CHAIR-01', qty: 40, unitPricePence: 5300 },
    ]);
    expect(r.map((e) => [e.type, e.sku])).toEqual([
      ['UNKNOWN_LINE', 'SKU-77'],
      ['PRICE_VARIANCE', 'CHAIR-01'],
    ]);
  });

  it('adds up one SKU split across lines before comparing to received', () => {
    // 50 + 50 = 100 billed, 95 received. Each line alone would pass.
    const r = run({}, [
      { sku: 'CHAIR-01', qty: 50, unitPricePence: 5000 },
      { sku: 'CHAIR-01', qty: 50, unitPricePence: 5000 },
      { sku: 'CHAIR-01', qty: 10, unitPricePence: 5000 },
    ]);
    expect(r).toEqual([
      expect.objectContaining({
        type: 'QTY_NOT_RECEIVED',
        expected: '95 received',
        actual: '100 billed',
      }),
    ]);
  });
});
