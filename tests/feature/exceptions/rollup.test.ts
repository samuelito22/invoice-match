import { describe, expect, it } from 'vitest';

import { rollupInvoiceStatus } from '@/feature/exceptions/lib/rollup';

describe('rollupInvoiceStatus', () => {
  it('stays in review while an exception is open', () => {
    expect(rollupInvoiceStatus(['ACCEPTED', 'OPEN'])).toBe('NEEDS_REVIEW');
  });

  it('stays in review while an exception is on hold', () => {
    expect(rollupInvoiceStatus(['REJECTED', 'ON_HOLD'])).toBe('NEEDS_REVIEW');
  });

  it('rejects the invoice when any exception is rejected', () => {
    expect(rollupInvoiceStatus(['ACCEPTED', 'REJECTED'])).toBe('REJECTED');
  });

  it('approves the invoice when every exception is approved', () => {
    expect(rollupInvoiceStatus(['ACCEPTED', 'ACCEPTED'])).toBe('APPROVED');
  });
});
