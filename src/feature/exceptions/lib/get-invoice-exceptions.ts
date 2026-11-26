import 'server-only';

import { db } from '@/shared/lib/db';

export const getInvoiceExceptions = (invoiceId: string) =>
  db.matchException.findMany({
    where: { invoiceId },
    // id breaks ties: rows written in one transaction share a timestamp.
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    include: { invoiceLine: { select: { sku: true } } },
  });

export type InvoiceException = Awaited<
  ReturnType<typeof getInvoiceExceptions>
>[number];
