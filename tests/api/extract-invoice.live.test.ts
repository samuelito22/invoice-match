import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { describe, expect, it, vi } from 'vitest';

import type * as Extract from '@/feature/invoices/lib/extract-invoice';

// Calls OpenRouter for real on the three sample PDFs. Costs a few cents and
// needs OPENROUTER_API_KEY, so it only runs with RUN_AI_TESTS=1 (pnpm test:ai).
const live = process.env.RUN_AI_TESTS === '1';

const read = (name: string) =>
  readFile(path.join(process.cwd(), 'public', 'samples', `${name}.pdf`));

describe.skipIf(!live)('extractInvoice (live OpenRouter)', () => {
  // api-setup.ts mocks this module; load the real one.
  const real = () =>
    vi.importActual<typeof Extract>('@/feature/invoices/lib/extract-invoice');

  it('reads the price-and-qty sample', { timeout: 90_000 }, async () => {
    const { extractInvoice } = await real();
    const out = await extractInvoice(
      new Uint8Array(await read('price-and-qty')),
    );
    expect(out).toMatchObject({
      supplierName: 'Acme Office Supplies',
      invoiceNumber: 'INV-2002',
      invoiceDate: '2026-11-22',
      poNumber: 'PO-1042',
      total: 5200,
    });
    expect(out.lines).toEqual([
      expect.objectContaining({ sku: 'CHAIR-01', qty: 100, unitPrice: 52 }),
    ]);
  });

  it('reads the clean sample', { timeout: 90_000 }, async () => {
    const { extractInvoice } = await real();
    const out = await extractInvoice(
      new Uint8Array(await read('clean-invoice')),
    );
    expect(out.poNumber).toBe('PO-1001');
    expect(out.lines.map((l) => [l.sku, l.qty, l.unitPrice])).toEqual([
      ['DESK-02', 10, 320],
      ['LAMP-05', 20, 25],
    ]);
  });

  it('reads the missing-po sample', { timeout: 90_000 }, async () => {
    const { extractInvoice } = await real();
    const out = await extractInvoice(new Uint8Array(await read('missing-po')));
    expect(out).toMatchObject({
      supplierName: 'Bolt Ltd',
      poNumber: 'PO-9999',
    });
    expect(out.lines[0]).toMatchObject({ sku: 'CABLE-10', unitPrice: 6.5 });
  });
});
