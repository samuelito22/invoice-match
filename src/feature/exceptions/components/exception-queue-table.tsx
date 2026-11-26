import Link from 'next/link';

import { EXCEPTION_STATUS, EXCEPTION_TYPE } from '@/shared/lib/labels';
import type { ExceptionStatus, ExceptionType } from '@/shared/types/domain';
import { Badge } from '@/shared/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table';
import { Text } from '@/shared/ui/typography';

type Row = {
  id: string;
  type: ExceptionType;
  status: ExceptionStatus;
  expected: string;
  actual: string;
  createdAt: Date;
  invoiceLine: { sku: string } | null;
  invoice: {
    id: string;
    invoiceNumber: string;
    supplierName: string;
    poNumber: string;
  };
};

const DAY = 24 * 60 * 60 * 1000;
const age = (d: Date) => {
  const days = Math.floor((Date.now() - d.getTime()) / DAY);
  return days < 1 ? 'Today' : `${days}d`;
};

export const ExceptionQueueTable = ({ rows }: { rows: Row[] }) => {
  if (!rows.length) {
    return <Text variant="subtle">Nothing waiting. The queue is clear.</Text>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Exception</TableHead>
          <TableHead>Invoice</TableHead>
          <TableHead>Supplier</TableHead>
          <TableHead>SKU</TableHead>
          <TableHead>Expected</TableHead>
          <TableHead>Actual</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Age</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="font-medium">
              {EXCEPTION_TYPE[r.type]}
            </TableCell>
            <TableCell>
              <Link
                href={`/invoices/${r.invoice.id}`}
                className="hover:underline"
              >
                {r.invoice.invoiceNumber}
              </Link>
            </TableCell>
            <TableCell>{r.invoice.supplierName}</TableCell>
            <TableCell>{r.invoiceLine?.sku ?? '-'}</TableCell>
            <TableCell>{r.expected}</TableCell>
            <TableCell className="text-text-danger">{r.actual}</TableCell>
            <TableCell>
              <Badge variant={EXCEPTION_STATUS[r.status].variant}>
                {EXCEPTION_STATUS[r.status].label}
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {age(r.createdAt)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
