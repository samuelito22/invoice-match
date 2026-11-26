import 'server-only';

import { db } from '@/shared/lib/db';
import type { ExceptionStatus, ExceptionType } from '@/shared/types/domain';

// Every undecided exception across all invoices, oldest first.
// ponytail: no pagination, fine at demo volume.
export const getExceptionQueue = ({
  type,
  status,
}: {
  type?: ExceptionType;
  status?: Extract<ExceptionStatus, 'OPEN' | 'ON_HOLD'>;
}) =>
  db.matchException.findMany({
    where: {
      status: status ?? { in: ['OPEN', 'ON_HOLD'] },
      ...(type && { type }),
    },
    // id breaks ties: rows written in one transaction share a timestamp.
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
    take: 200,
    include: {
      invoiceLine: { select: { sku: true } },
      invoice: {
        select: {
          id: true,
          invoiceNumber: true,
          supplierName: true,
          poNumber: true,
        },
      },
    },
  });

export type QueueRow = Awaited<ReturnType<typeof getExceptionQueue>>[number];
