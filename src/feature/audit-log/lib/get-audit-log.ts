import 'server-only';

import { db } from '@/shared/lib/db';

export const getAuditLog = (invoiceId: string) =>
  db.auditLog.findMany({
    where: { invoiceId },
    // id breaks ties: rows written in one transaction share a timestamp.
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
  });
