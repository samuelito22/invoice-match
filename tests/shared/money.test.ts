import { describe, expect, it } from 'vitest';

import { formatPence } from '@/shared/lib/money';

describe('formatPence', () => {
  it('formats pence as pounds with two decimals', () => {
    expect(formatPence(5000)).toBe('£50.00');
    expect(formatPence(650)).toBe('£6.50');
    expect(formatPence(0)).toBe('£0.00');
  });

  it('groups thousands', () => {
    expect(formatPence(520000)).toBe('£5,200.00');
  });
});
