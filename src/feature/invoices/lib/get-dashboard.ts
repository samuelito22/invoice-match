import 'server-only';

import { db } from '@/shared/lib/db';

export const getDashboard = async () => {
  const [byStatus, onHold, openExceptions, invoices] = await Promise.all([
    db.invoice.groupBy({ by: ['status'], _count: true }),
    db.invoice.aggregate({
      where: { status: 'NEEDS_REVIEW' },
      _sum: { totalPence: true },
    }),
    db.matchException.count({ where: { status: { in: ['OPEN', 'ON_HOLD'] } } }),
    // ponytail: no pagination, fine for a demo-sized table.
    db.invoice.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        _count: { select: { exceptions: { where: { status: 'OPEN' } } } },
      },
    }),
  ]);

  const count = (s: string) =>
    byStatus.find((r) => r.status === s)?._count ?? 0;

  return {
    stats: {
      approved: count('APPROVED'),
      needsReview: count('NEEDS_REVIEW'),
      rejected: count('REJECTED'),
      openExceptions,
      blockedPence: onHold._sum.totalPence ?? 0,
    },
    invoices: invoices.map((i) => ({
      id: i.id,
      supplierName: i.supplierName,
      invoiceNumber: i.invoiceNumber,
      poNumber: i.poNumber,
      invoiceDate: i.invoiceDate,
      totalPence: i.totalPence,
      status: i.status,
      openExceptions: i._count.exceptions,
    })),
  };
};

export type Dashboard = Awaited<ReturnType<typeof getDashboard>>;
