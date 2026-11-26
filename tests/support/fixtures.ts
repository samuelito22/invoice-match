import type { ExtractedInvoice } from '@/feature/invoices/schemas/extracted-invoice-schema';

// What the AI would return for each sample PDF (see scripts/generate-samples.ts).
// Tests pass these through a mocked extractInvoice, so no API calls are made.
let n = 0;
/** A fresh invoice number, so tests don't trip duplicate detection by accident. */
export const uniqueNumber = (prefix: string) =>
  `${prefix}-${Date.now()}-${n++}`;

export const cleanInvoice = (
  invoiceNumber = uniqueNumber('INV'),
): ExtractedInvoice => ({
  supplierName: 'Acme Office Supplies',
  invoiceNumber,
  invoiceDate: '2026-11-20',
  poNumber: 'PO-1001',
  lines: [
    { sku: 'DESK-02', description: 'Standing desk', qty: 10, unitPrice: 320 },
    { sku: 'LAMP-05', description: 'Desk lamp', qty: 20, unitPrice: 25 },
  ],
  total: 3700,
});

export const priceAndQtyInvoice = (
  invoiceNumber = uniqueNumber('INV'),
): ExtractedInvoice => ({
  supplierName: 'Acme Office Supplies',
  invoiceNumber,
  invoiceDate: '2026-11-22',
  poNumber: 'PO-1042',
  lines: [
    {
      sku: 'CHAIR-01',
      description: 'Ergonomic office chair',
      qty: 100,
      unitPrice: 52,
    },
  ],
  total: 5200,
});

export const missingPoInvoice = (
  invoiceNumber = uniqueNumber('BOLT'),
): ExtractedInvoice => ({
  supplierName: 'Bolt Ltd',
  invoiceNumber,
  invoiceDate: '2026-11-24',
  poNumber: 'PO-9999',
  lines: [
    {
      sku: 'CABLE-10',
      description: 'Cat6 cable, 10m',
      qty: 50,
      unitPrice: 6.5,
    },
  ],
  total: 325,
});
