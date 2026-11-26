import { formatPence } from '@/shared/lib/money';
import type { InvoiceStatus } from '@/shared/types/domain';
import { Heading, Text } from '@/shared/ui/typography';

import { InvoiceStatusBadge } from './invoice-status-badge';

const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });

export const InvoiceHeader = ({
  invoice,
}: {
  invoice: {
    supplierName: string;
    invoiceNumber: string;
    poNumber: string;
    invoiceDate: Date;
    totalPence: number;
    status: InvoiceStatus;
  };
}) => {
  const facts = [
    { label: 'Supplier', value: invoice.supplierName },
    { label: 'PO', value: invoice.poNumber || '-' },
    { label: 'Date', value: date.format(invoice.invoiceDate) },
    { label: 'Total', value: formatPence(invoice.totalPence) },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Heading variant="page">Invoice {invoice.invoiceNumber}</Heading>
        <InvoiceStatusBadge status={invoice.status} />
      </div>
      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt>
              <Text as="span" size="sm" variant="subtle">
                {f.label}
              </Text>
            </dt>
            <dd className="font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
