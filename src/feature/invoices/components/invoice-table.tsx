import Link from 'next/link';

import { formatPence } from '@/shared/lib/money';
import type { InvoiceStatus } from '@/shared/types/domain';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table';
import { Text } from '@/shared/ui/typography';

import { InvoiceStatusBadge } from './invoice-status-badge';

type Row = {
  id: string;
  supplierName: string;
  invoiceNumber: string;
  poNumber: string;
  invoiceDate: Date;
  totalPence: number;
  status: InvoiceStatus;
  openExceptions: number;
};

const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });

export const InvoiceTable = ({ invoices }: { invoices: Row[] }) => {
  if (!invoices.length) {
    return (
      <Text variant="subtle">No invoices yet. Upload one or try a sample.</Text>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Supplier</TableHead>
          <TableHead>PO</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Total</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Open exceptions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((i) => (
          <TableRow key={i.id}>
            <TableCell className="font-medium">
              <Link href={`/invoices/${i.id}`} className="hover:underline">
                {i.invoiceNumber}
              </Link>
            </TableCell>
            <TableCell>{i.supplierName}</TableCell>
            <TableCell>{i.poNumber || '-'}</TableCell>
            <TableCell>{date.format(i.invoiceDate)}</TableCell>
            <TableCell className="text-right tabular-nums">
              {formatPence(i.totalPence)}
            </TableCell>
            <TableCell>
              <InvoiceStatusBadge status={i.status} />
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {i.openExceptions || '-'}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
