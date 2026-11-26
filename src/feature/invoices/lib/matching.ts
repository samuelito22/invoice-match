import { formatPence } from '../../../shared/lib/money';
import type { ExceptionType } from '../../../shared/types/domain';

// Pure: no DB, no AI. Everything comes in as arguments, so it's easy to test.
// Relative imports so prisma/seed.ts (run by tsx, no "@/" alias) can use it too.

/** An invoice unit price may differ from the PO by up to 2%. */
export const PRICE_TOLERANCE = 0.02;

export type MatchInput = {
  invoice: {
    supplierId: string | null;
    lines: { sku: string; qty: number; unitPricePence: number }[];
  };
  po: {
    poNumber: string;
    supplierId: string;
    lines: { sku: string; qtyOrdered: number; unitPricePence: number }[];
  } | null;
  receipts: { lines: { sku: string; qtyReceived: number }[] }[];
  /** The caller looks this up: same supplier + invoice number already saved. */
  isDuplicate: boolean;
};

export type MatchException = {
  type: ExceptionType;
  /** The invoice line this is about. Absent for invoice-level problems. */
  sku?: string;
  expected: string;
  actual: string;
};

export const matchInvoice = ({
  invoice,
  po,
  receipts,
  isDuplicate,
}: MatchInput): MatchException[] => {
  const out: MatchException[] = [];

  if (isDuplicate) {
    out.push({
      type: 'DUPLICATE_INVOICE',
      expected: 'A new invoice number',
      actual: 'Already uploaded',
    });
  }

  // Nothing to compare lines against.
  if (!po) {
    out.push({
      type: 'MISSING_PO',
      expected: 'A known PO number',
      actual: 'PO not found',
    });
    return out;
  }

  if (invoice.supplierId !== po.supplierId) {
    out.push({
      type: 'SUPPLIER_MISMATCH',
      expected: `Supplier on ${po.poNumber}`,
      actual: invoice.supplierId ? 'A different supplier' : 'Unknown supplier',
    });
  }

  const received = new Map<string, number>();
  for (const r of receipts) {
    for (const l of r.lines) {
      received.set(l.sku, (received.get(l.sku) ?? 0) + l.qtyReceived);
    }
  }

  // Quantity is checked on the running total per SKU, so splitting one SKU
  // across several lines can't get past the received quantity.
  const billed = new Map<string, number>();
  const qtyFlagged = new Set<string>();

  for (const line of invoice.lines) {
    const poLine = po.lines.find((l) => l.sku === line.sku);

    if (!poLine) {
      out.push({
        type: 'UNKNOWN_LINE',
        sku: line.sku,
        expected: `SKU on ${po.poNumber}`,
        actual: `${line.sku} not ordered`,
      });
      continue;
    }

    const agreed = poLine.unitPricePence;
    if (Math.abs(line.unitPricePence - agreed) > agreed * PRICE_TOLERANCE) {
      out.push({
        type: 'PRICE_VARIANCE',
        sku: line.sku,
        expected: formatPence(agreed),
        actual: formatPence(line.unitPricePence),
      });
    }

    const qtyReceived = received.get(line.sku) ?? 0;
    const billedSoFar = (billed.get(line.sku) ?? 0) + line.qty;
    billed.set(line.sku, billedSoFar);
    if (billedSoFar > qtyReceived && !qtyFlagged.has(line.sku)) {
      qtyFlagged.add(line.sku);
      out.push({
        type: 'QTY_NOT_RECEIVED',
        sku: line.sku,
        expected: `${qtyReceived} received`,
        actual: `${billedSoFar} billed`,
      });
    }
  }

  return out;
};
