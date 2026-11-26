import { INVOICE_STATUS } from '@/shared/lib/labels';
import type { InvoiceStatus } from '@/shared/types/domain';
import { Badge } from '@/shared/ui/badge';

export const InvoiceStatusBadge = ({ status }: { status: InvoiceStatus }) => (
  <Badge variant={INVOICE_STATUS[status].variant}>
    {INVOICE_STATUS[status].label}
  </Badge>
);
