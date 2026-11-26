import 'server-only';

import { db } from '@/shared/lib/db';

// Every PO with its lines, deliveries and the quantity received per SKU:
// what the matcher compares invoices against.
export const getPurchaseOrders = async () => {
  const pos = await db.purchaseOrder.findMany({
    orderBy: { poNumber: 'asc' },
    include: {
      supplier: { select: { name: true } },
      lines: { orderBy: { sku: 'asc' } },
      receipts: {
        orderBy: [{ receivedAt: 'asc' }, { id: 'asc' }],
        include: { lines: true },
      },
    },
  });

  return pos.map((po) => {
    const received = new Map<string, number>();
    for (const r of po.receipts) {
      for (const l of r.lines) {
        received.set(l.sku, (received.get(l.sku) ?? 0) + l.qtyReceived);
      }
    }
    return {
      id: po.id,
      poNumber: po.poNumber,
      supplierName: po.supplier.name,
      createdAt: po.createdAt,
      lines: po.lines.map((l) => ({
        ...l,
        qtyReceived: received.get(l.sku) ?? 0,
      })),
      receipts: po.receipts.map((r) => ({
        id: r.id,
        receivedAt: r.receivedAt,
        lines: r.lines.map((l) => ({ sku: l.sku, qtyReceived: l.qtyReceived })),
      })),
    };
  });
};

export type PurchaseOrderView = Awaited<
  ReturnType<typeof getPurchaseOrders>
>[number];
