// Domain shapes the matcher and every feature agree on. Money in pence.
// Features never import each other, so shared vocabulary lives here.
export type InvoiceStatus =
  'EXTRACTED' | 'NEEDS_REVIEW' | 'APPROVED' | 'REJECTED';

export type ExceptionStatus = 'OPEN' | 'ACCEPTED' | 'REJECTED' | 'ON_HOLD';

export type ExceptionType =
  | 'MISSING_PO'
  | 'DUPLICATE_INVOICE'
  | 'SUPPLIER_MISMATCH'
  | 'UNKNOWN_LINE'
  | 'PRICE_VARIANCE'
  | 'QTY_NOT_RECEIVED';
