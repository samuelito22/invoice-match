import { formatPence } from '@/shared/lib/money';
import { cn } from '@/shared/lib/utils';
import { Badge } from '@/shared/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table';
import { Text } from '@/shared/ui/typography';

type PurchaseOrder = {
  poNumber: string;
  supplierName: string;
  createdAt: Date;
  lines: {
    id: string;
    sku: string;
    description: string;
    qtyOrdered: number;
    unitPricePence: number;
    qtyReceived: number;
  }[];
  receipts: {
    id: string;
    receivedAt: Date;
    lines: { sku: string; qtyReceived: number }[];
  }[];
};

const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium' });

// Read-only: what was agreed (lines) and what arrived (receipts).
export const PurchaseOrderCard = ({ po }: { po: PurchaseOrder }) => {
  const short = po.lines.some((l) => l.qtyReceived < l.qtyOrdered);
  const total = po.lines.reduce(
    (t, l) => t + l.qtyOrdered * l.unitPricePence,
    0,
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-3">
          <CardTitle>{po.poNumber}</CardTitle>
          <Text as="span" size="sm" variant="subtle">
            {po.supplierName} · raised {date.format(po.createdAt)} ·{' '}
            {formatPence(total)}
          </Text>
          <Badge variant={short ? 'warning' : 'success'}>
            {short ? 'Partly received' : 'Fully received'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Ordered</TableHead>
              <TableHead className="text-right">Received</TableHead>
              <TableHead className="text-right">Agreed price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {po.lines.map((l) => (
              <TableRow key={l.id}>
                <TableCell className="font-medium">{l.sku}</TableCell>
                <TableCell>{l.description}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {l.qtyOrdered}
                </TableCell>
                <TableCell
                  className={cn(
                    'text-right tabular-nums',
                    l.qtyReceived < l.qtyOrdered &&
                      'text-text-warning font-medium',
                  )}
                >
                  {l.qtyReceived}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatPence(l.unitPricePence)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex flex-col gap-1">
          <Text size="sm" weight="medium">
            Deliveries
          </Text>
          {po.receipts.length ? (
            <ul className="flex flex-col gap-1">
              {po.receipts.map((r) => (
                <li key={r.id}>
                  <Text size="sm" variant="subtle">
                    {date.format(r.receivedAt)}:{' '}
                    {r.lines
                      .map((l) => `${l.qtyReceived} × ${l.sku}`)
                      .join(', ')}
                  </Text>
                </li>
              ))}
            </ul>
          ) : (
            <Text size="sm" variant="subtle">
              Nothing received yet.
            </Text>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
