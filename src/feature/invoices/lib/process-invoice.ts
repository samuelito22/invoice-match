import 'server-only';

import { db, TX_OPTIONS } from '@/shared/lib/db';

import {
  toPence,
  type ExtractedInvoice,
} from '../schemas/extracted-invoice-schema';

import { matchInvoice } from './matching';

// Saves an extracted invoice, runs the matcher and sets the final status,
// all in one transaction so a half-processed invoice is never visible.
export const processInvoice = async (data: ExtractedInvoice, actor: string) =>
  db.$transaction(async (tx) => {
    const supplier = await tx.supplier.findFirst({
      where: {
        name: { equals: data.supplierName.trim(), mode: 'insensitive' },
      },
    });
    const po = data.poNumber
      ? await tx.purchaseOrder.findUnique({
          where: { poNumber: data.poNumber.trim() },
          include: { lines: true, receipts: { include: { lines: true } } },
        })
      : null;
    // ponytail: exact match on supplier + number. Unknown suppliers are matched by name.
    const existing = await tx.invoice.findFirst({
      where: supplier
        ? { supplierId: supplier.id, invoiceNumber: data.invoiceNumber }
        : {
            supplierId: null,
            supplierName: { equals: data.supplierName, mode: 'insensitive' },
            invoiceNumber: data.invoiceNumber,
          },
      select: { id: true },
    });

    const lines = data.lines.map((l) => ({
      sku: l.sku.trim(),
      description: l.description,
      qty: l.qty,
      unitPricePence: toPence(l.unitPrice),
    }));

    const invoice = await tx.invoice.create({
      data: {
        supplierId: supplier?.id ?? null,
        supplierName: data.supplierName,
        invoiceNumber: data.invoiceNumber,
        poNumber: data.poNumber,
        invoiceDate: new Date(data.invoiceDate),
        totalPence: toPence(data.total),
        status: 'EXTRACTED',
        lines: { create: lines },
        auditLogs: {
          create: { actor, action: 'extracted', toStatus: 'EXTRACTED' },
        },
      },
      include: { lines: true },
    });

    const exceptions = matchInvoice({
      invoice: { supplierId: invoice.supplierId, lines },
      po,
      receipts: po?.receipts ?? [],
      isDuplicate: Boolean(existing),
    });

    if (exceptions.length) {
      await tx.matchException.createMany({
        data: exceptions.map((e) => ({
          invoiceId: invoice.id,
          invoiceLineId: e.sku
            ? invoice.lines.find((l) => l.sku === e.sku)?.id
            : undefined,
          type: e.type,
          expected: e.expected,
          actual: e.actual,
        })),
      });
    }

    const status = exceptions.length ? 'NEEDS_REVIEW' : 'APPROVED';
    await tx.invoice.update({ where: { id: invoice.id }, data: { status } });
    await tx.auditLog.create({
      data: {
        invoiceId: invoice.id,
        actor: 'Matcher',
        action: exceptions.length ? 'flagged' : 'auto-approved',
        fromStatus: 'EXTRACTED',
        toStatus: status,
        note: exceptions.length
          ? exceptions.map((e) => e.type).join(', ')
          : null,
      },
    });

    return { id: invoice.id, status, exceptions: exceptions.length };
  }, TX_OPTIONS);
