import { describe, expect, it } from 'vitest';

import {
  extractedInvoiceSchema,
  toPence,
} from '@/feature/invoices/schemas/extracted-invoice-schema';

describe('toPence', () => {
  it('converts pounds to whole pence', () => {
    expect(toPence(50)).toBe(5000);
    expect(toPence(6.5)).toBe(650);
    expect(toPence(0)).toBe(0);
  });

  it('rounds away float noise instead of truncating', () => {
    expect(toPence(19.99)).toBe(1999); // 19.99 * 100 = 1998.9999...
    expect(toPence(0.1 + 0.2)).toBe(30);
    expect(toPence(24.999)).toBe(2500);
  });
});

describe('extractedInvoiceSchema', () => {
  const valid = {
    supplierName: 'Acme Office Supplies',
    invoiceNumber: 'INV-1',
    invoiceDate: '2026-11-20',
    poNumber: 'PO-1001',
    lines: [{ sku: 'A', description: 'Thing', qty: 2, unitPrice: 1.5 }],
    total: 3,
  };
  const parse = (patch: object) =>
    extractedInvoiceSchema.safeParse({ ...valid, ...patch }).success;

  it('accepts a well-formed extraction', () => {
    expect(parse({})).toBe(true);
  });

  it('accepts an empty PO number (the matcher flags it)', () => {
    expect(parse({ poNumber: '' })).toBe(true);
  });

  it('rejects a date that is not YYYY-MM-DD', () => {
    expect(parse({ invoiceDate: '20/11/2026' })).toBe(false);
  });

  it('rejects an invoice with no lines', () => {
    expect(parse({ lines: [] })).toBe(false);
  });

  it('rejects fractional or negative quantities and negative prices', () => {
    const line = valid.lines[0];
    expect(parse({ lines: [{ ...line, qty: 1.5 }] })).toBe(false);
    expect(parse({ lines: [{ ...line, qty: -1 }] })).toBe(false);
    expect(parse({ lines: [{ ...line, unitPrice: -1 }] })).toBe(false);
  });
});
