'use server';

import { revalidatePath } from 'next/cache';

import { getActor } from '@/shared/lib/actor';
import { db, TX_OPTIONS } from '@/shared/lib/db';
import { EXCEPTION_STATUS } from '@/shared/lib/labels';

import {
  resolveExceptionSchema,
  type ResolveExceptionInput,
} from '../schemas/resolve-exception-schema';

import { rollupInvoiceStatus } from './rollup';

type Result = { ok: true } | { ok: false; error: string };

class Refused extends Error {}

export const resolveExceptionAction = async (
  input: ResolveExceptionInput,
): Promise<Result> => {
  const parsed = resolveExceptionSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid' };
  }
  const { exceptionId, decision, note } = parsed.data;
  const actor = await getActor();

  try {
    const invoiceId = await db.$transaction(async (tx) => {
      const exc = await tx.matchException.findUnique({
        where: { id: exceptionId },
        include: { invoice: true, invoiceLine: { select: { sku: true } } },
      });
      if (!exc) throw new Refused('Exception not found');
      if (exc.invoice.status !== 'NEEDS_REVIEW') {
        throw new Refused('This invoice is no longer in review');
      }

      // Conditional update: a second click or a second clerk loses the race.
      const { count } = await tx.matchException.updateMany({
        where: { id: exceptionId, status: { in: ['OPEN', 'ON_HOLD'] } },
        data: {
          status: decision,
          resolvedBy: actor,
          resolvedAt: decision === 'ON_HOLD' ? null : new Date(),
          note: note || null,
        },
      });
      if (count !== 1) throw new Refused('Already decided');

      const all = await tx.matchException.findMany({
        where: { invoiceId: exc.invoiceId },
        select: { status: true },
      });
      const from = exc.invoice.status;
      const to = rollupInvoiceStatus(all.map((e) => e.status));
      if (to !== from) {
        await tx.invoice.update({
          where: { id: exc.invoiceId },
          data: { status: to },
        });
      }

      const sku = exc.invoiceLine ? ` (${exc.invoiceLine.sku})` : '';
      await tx.auditLog.create({
        data: {
          invoiceId: exc.invoiceId,
          actor,
          action: `${EXCEPTION_STATUS[decision].label} ${exc.type}${sku}`,
          fromStatus: from,
          toStatus: to,
          note: note || null,
        },
      });
      return exc.invoiceId;
    }, TX_OPTIONS);

    revalidatePath('/');
    revalidatePath(`/invoices/${invoiceId}`);
    return { ok: true };
  } catch (err) {
    if (err instanceof Refused) return { ok: false, error: err.message };
    throw err;
  }
};
