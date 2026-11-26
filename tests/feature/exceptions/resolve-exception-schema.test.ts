import { describe, expect, it } from 'vitest';

import { resolveExceptionSchema } from '@/feature/exceptions/schemas/resolve-exception-schema';

const parse = (input: object) =>
  resolveExceptionSchema.safeParse({ exceptionId: 'e1', ...input });

describe('resolveExceptionSchema', () => {
  it('lets an approval go through without a note', () => {
    expect(parse({ decision: 'ACCEPTED' }).success).toBe(true);
  });

  it.each(['REJECTED', 'ON_HOLD'])('requires a note for %s', (decision) => {
    const res = parse({ decision });
    expect(res.success).toBe(false);
    expect(res.error?.issues[0]?.message).toBe('Add a note to reject or hold');
    expect(parse({ decision, note: 'why' }).success).toBe(true);
  });

  it('treats a whitespace-only note as missing', () => {
    expect(parse({ decision: 'REJECTED', note: '   ' }).success).toBe(false);
  });

  it('rejects unknown decisions, like reopening', () => {
    expect(parse({ decision: 'OPEN' }).success).toBe(false);
  });

  it('caps notes at 500 characters', () => {
    expect(parse({ decision: 'REJECTED', note: 'x'.repeat(501) }).success).toBe(
      false,
    );
  });
});
