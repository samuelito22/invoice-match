import type {
  ExceptionStatus,
  InvoiceStatus,
} from '../../../shared/types/domain';

// Pure. The invoice's status once its exceptions are decided: anything still
// open or on hold keeps it in review; one rejection rejects the invoice.
export const rollupInvoiceStatus = (
  statuses: ExceptionStatus[],
): InvoiceStatus => {
  if (statuses.some((s) => s === 'OPEN' || s === 'ON_HOLD'))
    return 'NEEDS_REVIEW';
  if (statuses.includes('REJECTED')) return 'REJECTED';
  return 'APPROVED';
};
