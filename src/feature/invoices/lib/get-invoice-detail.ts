import 'server-only';
import { notFound } from 'next/navigation';

import { db } from '@/shared/lib/db';

// The invoice, plus what each line is compared against: the PO line and the
// quantity received across every delivery.
export const getInvoiceDetail = async (id: string) => {
  const invoice = await db.invoice.findUnique({
    where: { id },
    include: {
      lines: { include: { exceptions: { select: { type: true } } } },
    },
  });
  if (!invoice) notFound();

  const po = invoice.poNumber
    ? await db.purchaseOrder.findUnique({
        where: { poNumber: invoice.poNumber },
        include: { lines: true, receipts: { include: { lines: true } } },
      })
    : null;

  const received = new Map<string, number>();
  for (const r of po?.receipts ?? []) {
    for (const l of r.lines) {
      received.set(l.sku, (received.get(l.sku) ?? 0) + l.qtyReceived);
    }
  }

  return {
    invoice,
    poFound: Boolean(po),
    lines: invoice.lines.map((l) => {
      const poLine = po?.lines.find((p) => p.sku === l.sku);
      const flags = new Set(l.exceptions.map((e) => e.type));
      return {
        id: l.id,
        sku: l.sku,
        description: l.description,
        qty: l.qty,
        unitPricePence: l.unitPricePence,
        poUnitPricePence: poLine?.unitPricePence ?? null,
        qtyOrdered: poLine?.qtyOrdered ?? null,
        qtyReceived: po ? (received.get(l.sku) ?? 0) : null,
        priceFlag: flags.has('PRICE_VARIANCE'),
        qtyFlag: flags.has('QTY_NOT_RECEIVED'),
        unknownFlag: flags.has('UNKNOWN_LINE'),
      };
    }),
  };
};

export type InvoiceDetail = Awaited<ReturnType<typeof getInvoiceDetail>>;
