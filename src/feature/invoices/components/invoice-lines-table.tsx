import { formatPence } from '@/shared/lib/money';
import { cn } from '@/shared/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table';

type Line = {
  id: string;
  sku: string;
  description: string;
  qty: number;
  unitPricePence: number;
  poUnitPricePence: number | null;
  qtyOrdered: number | null;
  qtyReceived: number | null;
  priceFlag: boolean;
  qtyFlag: boolean;
  unknownFlag: boolean;
};

const FLAG = 'bg-background-danger-subtler text-text-danger-bolder font-medium';
const dash = (v: number | null, f: (n: number) => string = String) =>
  v === null ? '-' : f(v);

// Invoice vs PO vs received, line by line. Mismatched cells are highlighted.
export const InvoiceLinesTable = ({
  lines,
  poFound,
}: {
  lines: Line[];
  poFound: boolean;
}) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>SKU</TableHead>
        <TableHead>Description</TableHead>
        <TableHead className="text-right">Billed qty</TableHead>
        <TableHead className="text-right">Ordered</TableHead>
        <TableHead className="text-right">Received</TableHead>
        <TableHead className="text-right">Billed price</TableHead>
        <TableHead className="text-right">PO price</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {lines.map((l) => (
        <TableRow key={l.id} className={cn(l.unknownFlag && FLAG)}>
          <TableCell className="font-medium">{l.sku}</TableCell>
          <TableCell>
            {l.description}
            {l.unknownFlag && ' (not on PO)'}
          </TableCell>
          <TableCell
            className={cn('text-right tabular-nums', l.qtyFlag && FLAG)}
          >
            {l.qty}
          </TableCell>
          <TableCell className="text-right tabular-nums">
            {dash(l.qtyOrdered)}
          </TableCell>
          <TableCell
            className={cn('text-right tabular-nums', l.qtyFlag && FLAG)}
          >
            {dash(l.qtyReceived)}
          </TableCell>
          <TableCell
            className={cn('text-right tabular-nums', l.priceFlag && FLAG)}
          >
            {formatPence(l.unitPricePence)}
          </TableCell>
          <TableCell
            className={cn('text-right tabular-nums', l.priceFlag && FLAG)}
          >
            {dash(l.poUnitPricePence, formatPence)}
          </TableCell>
        </TableRow>
      ))}
      {!poFound && (
        <TableRow>
          <TableCell colSpan={7} className="text-text-subtle">
            The PO on this invoice wasn't found, so there is nothing to compare
            against.
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  </Table>
);
