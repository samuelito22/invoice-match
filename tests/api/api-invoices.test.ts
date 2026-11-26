import { describe, expect, it, vi } from 'vitest';

import { extractInvoice } from '@/feature/invoices/lib/extract-invoice';
import { db } from '@/shared/lib/db';

import { loadInvoice, pdfFile, postForm, uploadAs } from '../support/api';
import {
  cleanInvoice,
  missingPoInvoice,
  priceAndQtyInvoice,
  uniqueNumber,
} from '../support/fixtures';
import { cookieJar } from '../support/request-context';

const types = (inv: Awaited<ReturnType<typeof loadInvoice>>) =>
  inv.exceptions.map((e) => e.type).sort();

describe('POST /api/invoices: input validation', () => {
  it('rejects a body that is not multipart', async () => {
    const { POST } = await import('@/feature/invoices/api/api-invoices');
    const res = await POST(
      new Request('http://test/api/invoices', {
        method: 'POST',
        body: '{}',
        headers: { 'content-type': 'application/json' },
      }),
    );
    expect(res.status).toBe(400);
  });

  it('rejects a request with neither a file nor a sample', async () => {
    const res = await postForm({ note: 'nothing here' });
    expect(res).toEqual({
      status: 400,
      body: { error: 'Attach a PDF or pick a sample' },
    });
  });

  it('rejects a sample name outside the allowlist', async () => {
    const res = await postForm({ sample: '../../.env' });
    expect(res).toEqual({ status: 400, body: { error: 'Unknown sample' } });
  });

  it('rejects a file that is not a PDF', async () => {
    const res = await postForm({
      file: new File(['hi'], 'notes.txt', { type: 'text/plain' }),
    });
    expect(res).toEqual({ status: 400, body: { error: 'Upload a PDF' } });
  });

  it('rejects a PDF over 10 MB', async () => {
    const big = pdfFile('big.pdf', 'x'.repeat(10 * 1024 * 1024 + 1));
    const res = await postForm({ file: big });
    expect(res).toEqual({ status: 400, body: { error: 'PDF is over 10 MB' } });
  });

  it('returns 422 and saves nothing when extraction fails', async () => {
    const before = await db.invoice.count();
    vi.mocked(extractInvoice).mockRejectedValueOnce(new Error('bad output'));
    vi.spyOn(console, 'error').mockImplementationOnce(() => {});

    const res = await postForm({ file: pdfFile() });

    expect(res).toEqual({
      status: 422,
      body: { error: "Couldn't read that invoice" },
    });
    expect(await db.invoice.count()).toBe(before);
  });
});

describe('POST /api/invoices: matching outcomes', () => {
  it('auto-approves a clean invoice and logs both steps', async () => {
    const res = await uploadAs(cleanInvoice());
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ status: 'APPROVED', exceptions: 0 });

    const inv = await loadInvoice(res.body.id);
    expect(inv.status).toBe('APPROVED');
    expect(inv.lines).toHaveLength(2);
    expect(inv.exceptions).toEqual([]);
    expect(
      inv.auditLogs.map((a) => [a.action, a.fromStatus, a.toStatus]),
    ).toEqual([
      ['extracted', null, 'EXTRACTED'],
      ['auto-approved', 'EXTRACTED', 'APPROVED'],
    ]);
  });

  it('stores money as integer pence, rounding the model output', async () => {
    const extracted = cleanInvoice();
    extracted.lines[1].unitPrice = 24.999; // rounds to £25.00, within tolerance
    extracted.total = 3699.995;
    const res = await uploadAs(extracted);

    const inv = await loadInvoice(res.body.id);
    expect(inv.totalPence).toBe(370000);
    expect(inv.lines.map((l) => l.unitPricePence)).toEqual([32000, 2500]);
    expect(inv.status).toBe('APPROVED');
  });

  it('flags price and quantity against PO-1042, linked to the line', async () => {
    const res = await uploadAs(priceAndQtyInvoice());
    expect(res.body).toMatchObject({ status: 'NEEDS_REVIEW', exceptions: 2 });

    const inv = await loadInvoice(res.body.id);
    expect(types(inv)).toEqual(['PRICE_VARIANCE', 'QTY_NOT_RECEIVED']);
    expect(inv.exceptions.every((e) => e.invoiceLine?.sku === 'CHAIR-01')).toBe(
      true,
    );
    expect(inv.exceptions.every((e) => e.status === 'OPEN')).toBe(true);
    const price = inv.exceptions.find((e) => e.type === 'PRICE_VARIANCE');
    expect([price?.expected, price?.actual]).toEqual(['£50.00', '£52.00']);
    expect(inv.auditLogs.at(-1)).toMatchObject({
      actor: 'Matcher',
      action: 'flagged',
      toStatus: 'NEEDS_REVIEW',
      note: 'PRICE_VARIANCE, QTY_NOT_RECEIVED',
    });
  });

  it('flags MISSING_PO when the PO does not exist', async () => {
    const res = await uploadAs(missingPoInvoice());
    const inv = await loadInvoice(res.body.id);
    expect(inv.status).toBe('NEEDS_REVIEW');
    expect(types(inv)).toEqual(['MISSING_PO']);
    expect(inv.exceptions[0].invoiceLineId).toBeNull();
  });

  it('saves a duplicate invoice and flags it', async () => {
    const number = uniqueNumber('DUP');
    const first = await uploadAs(cleanInvoice(number));
    const second = await uploadAs(cleanInvoice(number));

    expect(first.body.status).toBe('APPROVED');
    expect(second.body.status).toBe('NEEDS_REVIEW');
    expect(types(await loadInvoice(second.body.id))).toEqual([
      'DUPLICATE_INVOICE',
    ]);
  });

  it('matches the supplier name case-insensitively', async () => {
    const extracted = cleanInvoice();
    extracted.supplierName = '  acme office SUPPLIES ';
    const res = await uploadAs(extracted);
    expect(res.body.status).toBe('APPROVED');
  });

  it('flags SUPPLIER_MISMATCH for an unknown supplier, keeping its name', async () => {
    const extracted = cleanInvoice();
    extracted.supplierName = 'Shady Imports';
    const res = await uploadAs(extracted);

    const inv = await loadInvoice(res.body.id);
    expect(inv.supplierId).toBeNull();
    expect(inv.supplierName).toBe('Shady Imports');
    expect(types(inv)).toEqual(['SUPPLIER_MISMATCH']);
  });

  it('flags UNKNOWN_LINE for a SKU that was never ordered', async () => {
    const extracted = cleanInvoice();
    extracted.lines.push({
      sku: 'SKU-77',
      description: 'Mystery item',
      qty: 1,
      unitPrice: 99,
    });
    const res = await uploadAs(extracted);

    const inv = await loadInvoice(res.body.id);
    expect(types(inv)).toEqual(['UNKNOWN_LINE']);
    expect(inv.exceptions[0].invoiceLine?.sku).toBe('SKU-77');
  });

  it('records the "Acting as" user as the uploader', async () => {
    cookieJar.set('acting-as', 'Priya Shah (AP clerk)');
    const res = await uploadAs(cleanInvoice());
    const inv = await loadInvoice(res.body.id);
    expect(inv.auditLogs[0].actor).toBe('Priya Shah (AP clerk)');
  });

  it('ignores a forged "Acting as" cookie and uses the default', async () => {
    cookieJar.set('acting-as', 'Someone Else');
    const res = await uploadAs(cleanInvoice());
    const inv = await loadInvoice(res.body.id);
    expect(inv.auditLogs[0].actor).toBe('Alex Morgan (AP clerk)');
  });
});

describe('POST /api/invoices: samples', () => {
  it('reads the sample PDF from public/samples and sends it for extraction', async () => {
    vi.mocked(extractInvoice).mockResolvedValueOnce(priceAndQtyInvoice());
    const res = await postForm({ sample: 'price-and-qty' });

    expect(res.status).toBe(201);
    const pdf = vi.mocked(extractInvoice).mock.calls[0][0];
    expect(Buffer.from(pdf.subarray(0, 5)).toString()).toBe('%PDF-');
  });
});
