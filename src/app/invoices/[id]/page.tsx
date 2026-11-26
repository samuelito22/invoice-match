import Link from 'next/link';

import { AuditTimeline } from '@/feature/audit-log';
import { getAuditLog } from '@/feature/audit-log/lib/get-audit-log';
import { ExceptionList } from '@/feature/exceptions';
import { getInvoiceExceptions } from '@/feature/exceptions/lib/get-invoice-exceptions';
import { InvoiceHeader, InvoiceLinesTable } from '@/feature/invoices';
import { getInvoiceDetail } from '@/feature/invoices/lib/get-invoice-detail';
import { Heading } from '@/shared/ui/typography';

export const dynamic = 'force-dynamic';

const InvoiceDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const [{ invoice, lines, poFound }, exceptions, audit] = await Promise.all([
    getInvoiceDetail(id),
    getInvoiceExceptions(id),
    getAuditLog(id),
  ]);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 p-6">
      <Link href="/" className="text-text-subtle text-sm hover:underline">
        ← All invoices
      </Link>
      <InvoiceHeader invoice={invoice} />

      <section className="flex flex-col gap-3">
        <Heading>Lines</Heading>
        <InvoiceLinesTable lines={lines} poFound={poFound} />
      </section>

      <section className="flex flex-col gap-3">
        <Heading>Exceptions</Heading>
        <ExceptionList
          exceptions={exceptions}
          canAct={invoice.status === 'NEEDS_REVIEW'}
        />
      </section>

      <section className="flex flex-col gap-3">
        <Heading>Audit log</Heading>
        <AuditTimeline entries={audit} />
      </section>
    </main>
  );
};

export default InvoiceDetailPage;
