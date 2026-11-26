import type {
  ExceptionStatus,
  ExceptionType,
  InvoiceStatus,
} from '@/shared/types/domain';
import type { BadgeVariant } from '@/shared/ui/badge';

// Readable names for enum values. Shared because invoices, exceptions and the
// audit log all show them.
export const INVOICE_STATUS: Record<
  InvoiceStatus,
  { label: string; variant: BadgeVariant }
> = {
  EXTRACTED: { label: 'Extracted', variant: 'secondary' },
  NEEDS_REVIEW: { label: 'Needs review', variant: 'warning' },
  APPROVED: { label: 'Approved', variant: 'success' },
  REJECTED: { label: 'Rejected', variant: 'destructive' },
};

export const EXCEPTION_STATUS: Record<
  ExceptionStatus,
  { label: string; variant: BadgeVariant }
> = {
  OPEN: { label: 'Open', variant: 'warning' },
  ON_HOLD: { label: 'On hold', variant: 'info' },
  ACCEPTED: { label: 'Approved', variant: 'success' },
  REJECTED: { label: 'Rejected', variant: 'destructive' },
};

export const EXCEPTION_TYPE: Record<ExceptionType, string> = {
  MISSING_PO: 'PO not found',
  DUPLICATE_INVOICE: 'Duplicate invoice',
  SUPPLIER_MISMATCH: 'Supplier mismatch',
  UNKNOWN_LINE: 'Item not on PO',
  PRICE_VARIANCE: 'Price variance',
  QTY_NOT_RECEIVED: 'Quantity not received',
};
