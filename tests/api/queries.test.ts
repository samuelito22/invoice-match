import { describe, expect, it } from 'vitest';

import { getAuditLog } from '@/feature/audit-log/lib/get-audit-log';
import { getExceptionQueue } from '@/feature/exceptions/lib/get-exception-queue';
import { resolveExceptionAction } from '@/feature/exceptions/lib/resolve-exception-action';
import { getDashboard } from '@/feature/invoices/lib/get-dashboard';
import { getInvoiceDetail } from '@/feature/invoices/lib/get-invoice-detail';
import { getPurchaseOrders } from '@/feature/purchase-orders/lib/get-purchase-orders';

import { loadInvoice, uploadAs } from '../support/api';
import {
  cleanInvoice,
  missingPoInvoice,
  priceAndQtyInvoice,
} from '../support/fixtures';

// The data the pages render. Other test files add invoices to the same
// schema, so counts are compared before and after rather than absolute.

describe('getDashboard', () => {
  it('counts invoices by status, open exceptions and money blocked', async () => {
    const before = await getDashboard();
    await uploadAs(cleanInvoice());
    await uploadAs(priceAndQtyInvoice()); // £5,200, 2 exceptions
    const after = await getDashboard();

    expect(after.stats.approved - before.stats.approved).toBe(1);
    expect(after.stats.needsReview - before.stats.needsReview).toBe(1);
    expect(after.stats.openExceptions - before.stats.openExceptions).toBe(2);
    expect(after.stats.blockedPence - before.stats.blockedPence).toBe(520000);
  });

  it('lists the newest invoice first with its open exception count', async () => {
    const res = await uploadAs(missingPoInvoice());
    const { invoices } = await getDashboard();
    expect(invoices[0]).toMatchObject({
      id: res.body.id,
      status: 'NEEDS_REVIEW',
      openExceptions: 1,
    });
  });
});

describe('getExceptionQueue', () => {
  it('holds only undecided exceptions', async () => {
    const rows = await getExceptionQueue({});
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((r) => ['OPEN', 'ON_HOLD'].includes(r.status))).toBe(
      true,
    );
  });

  it('filters by type and by status', async () => {
    const res = await uploadAs(priceAndQtyInvoice());
    const inv = await loadInvoice(res.body.id);
    const price = inv.exceptions.find((e) => e.type === 'PRICE_VARIANCE')!;
    await resolveExceptionAction({
      exceptionId: price.id,
      decision: 'ON_HOLD',
      note: 'checking',
    });

    const missing = await getExceptionQueue({ type: 'MISSING_PO' });
    expect(missing.length).toBeGreaterThan(0);
    expect(missing.every((r) => r.type === 'MISSING_PO')).toBe(true);

    const held = await getExceptionQueue({ status: 'ON_HOLD' });
    expect(held.map((r) => r.id)).toContain(price.id);
    expect(held.every((r) => r.status === 'ON_HOLD')).toBe(true);

    const open = await getExceptionQueue({ status: 'OPEN' });
    expect(open.map((r) => r.id)).not.toContain(price.id);
  });

  it('drops an exception from the queue once it is decided', async () => {
    const res = await uploadAs(missingPoInvoice());
    const inv = await loadInvoice(res.body.id);
    const id = inv.exceptions[0].id;
    expect((await getExceptionQueue({})).map((r) => r.id)).toContain(id);

    await resolveExceptionAction({ exceptionId: id, decision: 'ACCEPTED' });
    expect((await getExceptionQueue({})).map((r) => r.id)).not.toContain(id);
  });
});

describe('getInvoiceDetail', () => {
  it('lines up each invoice line with the PO and what was received', async () => {
    const res = await uploadAs(priceAndQtyInvoice());
    const detail = await getInvoiceDetail(res.body.id);

    expect(detail.poFound).toBe(true);
    expect(detail.lines).toEqual([
      expect.objectContaining({
        sku: 'CHAIR-01',
        qty: 100,
        unitPricePence: 5200,
        poUnitPricePence: 5000,
        qtyOrdered: 100,
        qtyReceived: 95, // 60 + 35 across two deliveries
        priceFlag: true,
        qtyFlag: true,
        unknownFlag: false,
      }),
    ]);
  });

  it('has nothing to compare against when the PO is missing', async () => {
    const res = await uploadAs(missingPoInvoice());
    const detail = await getInvoiceDetail(res.body.id);
    expect(detail.poFound).toBe(false);
    expect(detail.lines[0]).toMatchObject({
      poUnitPricePence: null,
      qtyReceived: null,
    });
  });

  it('throws Next.js notFound for an unknown id', async () => {
    await expect(getInvoiceDetail('nope')).rejects.toThrow(
      /NEXT_HTTP_ERROR|NEXT_NOT_FOUND/,
    );
  });
});

describe('getAuditLog', () => {
  it('returns the trail in the order it happened', async () => {
    const res = await uploadAs(priceAndQtyInvoice());
    const inv = await loadInvoice(res.body.id);
    for (const e of inv.exceptions) {
      await resolveExceptionAction({ exceptionId: e.id, decision: 'ACCEPTED' });
    }

    const log = await getAuditLog(res.body.id);
    expect(log.map((a) => a.action)).toEqual([
      'extracted',
      'flagged',
      ...inv.exceptions.map(
        (e) => `Approved ${e.type} (${e.invoiceLine?.sku})`,
      ),
    ]);
    expect(log.at(-1)?.toStatus).toBe('APPROVED');
  });
});

describe('getPurchaseOrders', () => {
  it('lists the seeded POs with received quantities summed per SKU', async () => {
    const pos = await getPurchaseOrders();
    expect(pos.map((p) => p.poNumber)).toEqual([
      'PO-1001',
      'PO-1042',
      'PO-1050',
      'PO-1063',
    ]);

    const po1042 = pos.find((p) => p.poNumber === 'PO-1042')!;
    expect(po1042.supplierName).toBe('Acme Office Supplies');
    expect(po1042.receipts).toHaveLength(2);
    expect(po1042.lines).toEqual([
      expect.objectContaining({
        sku: 'CHAIR-01',
        qtyOrdered: 100,
        qtyReceived: 95,
        unitPricePence: 5000,
      }),
    ]);
  });
});
