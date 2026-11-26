import { describe, expect, it } from 'vitest';

import { resolveExceptionAction } from '@/feature/exceptions/lib/resolve-exception-action';

import { loadInvoice, uploadAs } from '../support/api';
import { priceAndQtyInvoice } from '../support/fixtures';
import { cookieJar, revalidated } from '../support/request-context';

// An invoice in review with two OPEN exceptions: price and quantity.
const invoiceInReview = async () => {
  const res = await uploadAs(priceAndQtyInvoice());
  const inv = await loadInvoice(res.body.id);
  const byType = (t: string) => inv.exceptions.find((e) => e.type === t)!.id;
  return {
    id: inv.id,
    price: byType('PRICE_VARIANCE'),
    qty: byType('QTY_NOT_RECEIVED'),
  };
};

describe('resolveExceptionAction', () => {
  it('requires a note to reject', async () => {
    const { qty } = await invoiceInReview();
    const res = await resolveExceptionAction({
      exceptionId: qty,
      decision: 'REJECTED',
    });
    expect(res).toEqual({ ok: false, error: 'Add a note to reject or hold' });
  });

  it('requires a note to hold, and a blank note does not count', async () => {
    const { qty } = await invoiceInReview();
    const res = await resolveExceptionAction({
      exceptionId: qty,
      decision: 'ON_HOLD',
      note: '   ',
    });
    expect(res.ok).toBe(false);
  });

  it('keeps the invoice in review until every exception is decided', async () => {
    const { id, price } = await invoiceInReview();
    const res = await resolveExceptionAction({
      exceptionId: price,
      decision: 'ACCEPTED',
    });
    expect(res).toEqual({ ok: true });

    const inv = await loadInvoice(id);
    expect(inv.status).toBe('NEEDS_REVIEW');
    expect(inv.exceptions.find((e) => e.id === price)).toMatchObject({
      status: 'ACCEPTED',
      resolvedBy: 'Alex Morgan (AP clerk)',
    });
    expect(inv.auditLogs.at(-1)).toMatchObject({
      action: 'Approved PRICE_VARIANCE (CHAIR-01)',
      fromStatus: 'NEEDS_REVIEW',
      toStatus: 'NEEDS_REVIEW',
    });
    expect(revalidated).toEqual(['/', `/invoices/${id}`]);
  });

  it('approves the invoice when every exception is approved', async () => {
    const { id, price, qty } = await invoiceInReview();
    await resolveExceptionAction({ exceptionId: price, decision: 'ACCEPTED' });
    await resolveExceptionAction({ exceptionId: qty, decision: 'ACCEPTED' });

    const inv = await loadInvoice(id);
    expect(inv.status).toBe('APPROVED');
    expect(inv.auditLogs.at(-1)).toMatchObject({
      fromStatus: 'NEEDS_REVIEW',
      toStatus: 'APPROVED',
    });
  });

  it('rejects the invoice when any exception is rejected', async () => {
    const { id, price, qty } = await invoiceInReview();
    await resolveExceptionAction({ exceptionId: price, decision: 'ACCEPTED' });
    await resolveExceptionAction({
      exceptionId: qty,
      decision: 'REJECTED',
      note: 'Only 95 arrived',
    });

    const inv = await loadInvoice(id);
    expect(inv.status).toBe('REJECTED');
    expect(inv.auditLogs.at(-1)).toMatchObject({
      action: 'Rejected QTY_NOT_RECEIVED (CHAIR-01)',
      toStatus: 'REJECTED',
      note: 'Only 95 arrived',
    });
  });

  it('lets a held exception be decided later, and holds block the invoice', async () => {
    const { id, price, qty } = await invoiceInReview();
    await resolveExceptionAction({
      exceptionId: price,
      decision: 'ON_HOLD',
      note: 'Asking the supplier',
    });
    await resolveExceptionAction({ exceptionId: qty, decision: 'ACCEPTED' });
    expect((await loadInvoice(id)).status).toBe('NEEDS_REVIEW');

    const held = (await loadInvoice(id)).exceptions.find((e) => e.id === price);
    expect(held).toMatchObject({ status: 'ON_HOLD', resolvedAt: null });

    await resolveExceptionAction({ exceptionId: price, decision: 'ACCEPTED' });
    expect((await loadInvoice(id)).status).toBe('APPROVED');
  });

  it('refuses to decide the same exception twice', async () => {
    const { price } = await invoiceInReview();
    await resolveExceptionAction({ exceptionId: price, decision: 'ACCEPTED' });
    const again = await resolveExceptionAction({
      exceptionId: price,
      decision: 'REJECTED',
      note: 'changed my mind',
    });
    expect(again).toEqual({ ok: false, error: 'Already decided' });
  });

  it('lets only one of two simultaneous decisions win', async () => {
    const { id, price } = await invoiceInReview();
    const results = await Promise.all([
      resolveExceptionAction({ exceptionId: price, decision: 'ACCEPTED' }),
      resolveExceptionAction({
        exceptionId: price,
        decision: 'REJECTED',
        note: 'race',
      }),
    ]);
    expect(results.filter((r) => r.ok)).toHaveLength(1);

    const decisions = (await loadInvoice(id)).auditLogs.filter((a) =>
      a.action.includes('PRICE_VARIANCE ('),
    );
    expect(decisions).toHaveLength(1);
  });

  it('refuses decisions once the invoice has left review', async () => {
    const { price, qty } = await invoiceInReview();
    await resolveExceptionAction({
      exceptionId: qty,
      decision: 'REJECTED',
      note: 'short delivery',
    });
    await resolveExceptionAction({ exceptionId: price, decision: 'ACCEPTED' });
    // Invoice is now REJECTED; the second click on a stale page must not reopen it.
    const res = await resolveExceptionAction({
      exceptionId: price,
      decision: 'REJECTED',
      note: 'late',
    });
    expect(res).toEqual({
      ok: false,
      error: 'This invoice is no longer in review',
    });
  });

  it('returns an error for an unknown exception', async () => {
    const res = await resolveExceptionAction({
      exceptionId: 'does-not-exist',
      decision: 'ACCEPTED',
    });
    expect(res).toEqual({ ok: false, error: 'Exception not found' });
  });

  it('records the "Acting as" user on the decision', async () => {
    const { id, price } = await invoiceInReview();
    cookieJar.set('acting-as', 'Sam Lee (Finance manager)');
    await resolveExceptionAction({ exceptionId: price, decision: 'ACCEPTED' });

    const inv = await loadInvoice(id);
    expect(inv.auditLogs.at(-1)?.actor).toBe('Sam Lee (Finance manager)');
    expect(inv.exceptions.find((e) => e.id === price)?.resolvedBy).toBe(
      'Sam Lee (Finance manager)',
    );
  });
});
