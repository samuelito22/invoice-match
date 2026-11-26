import { vi } from 'vitest';

import { POST } from '@/feature/invoices/api/api-invoices';
import { extractInvoice } from '@/feature/invoices/lib/extract-invoice';
import type { ExtractedInvoice } from '@/feature/invoices/schemas/extracted-invoice-schema';
import { db } from '@/shared/lib/db';

const PDF_BYTES = '%PDF-1.4\n% test\n';

export const pdfFile = (name = 'invoice.pdf', bytes = PDF_BYTES) =>
  new File([bytes], name, { type: 'application/pdf' });

/** Calls POST /api/invoices with a multipart body, like the browser does. */
export const postForm = async (fields: Record<string, string | File>) => {
  const body = new FormData();
  for (const [k, v] of Object.entries(fields)) body.set(k, v);
  const res = await POST(
    new Request('http://test/api/invoices', { method: 'POST', body }),
  );
  return { status: res.status, body: await res.json() };
};

/** Uploads a PDF that the (mocked) AI reads as `extracted`. */
export const uploadAs = (extracted: ExtractedInvoice) => {
  vi.mocked(extractInvoice).mockResolvedValueOnce(extracted);
  return postForm({ file: pdfFile() });
};

/** The saved invoice with everything the tests assert on. */
export const loadInvoice = (id: string) =>
  db.invoice.findUniqueOrThrow({
    where: { id },
    include: {
      lines: { orderBy: { sku: 'asc' } },
      exceptions: {
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
        include: { invoiceLine: { select: { sku: true } } },
      },
      auditLogs: { orderBy: [{ createdAt: 'asc' }, { id: 'asc' }] },
    },
  });
