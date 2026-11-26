import * as z from 'zod';

export const DECISIONS = ['ACCEPTED', 'REJECTED', 'ON_HOLD'] as const;
export type Decision = (typeof DECISIONS)[number];

// A note is required to reject or hold, so the audit log says why.
export const resolveExceptionSchema = z
  .object({
    exceptionId: z.string().min(1),
    decision: z.enum(DECISIONS),
    note: z.string().trim().max(500).optional(),
  })
  .refine((v) => v.decision === 'ACCEPTED' || Boolean(v.note), {
    message: 'Add a note to reject or hold',
    path: ['note'],
  });

export type ResolveExceptionInput = z.input<typeof resolveExceptionSchema>;
