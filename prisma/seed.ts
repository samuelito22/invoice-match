// Seeds suppliers, POs and receipts the sample PDFs match against, plus two
// already-processed invoices so the dashboard isn't empty. Run: pnpm db:seed
// Wipes the InvoiceMatch tables first, so it can be re-run.
import { PrismaClient } from '@prisma/client';

import { matchInvoice } from '../src/feature/invoices/lib/matching';

const db = new PrismaClient();

const main = async () => {
  await db.auditLog.deleteMany();
  await db.matchException.deleteMany();
  await db.invoiceLine.deleteMany();
  await db.invoice.deleteMany();
  await db.receiptLine.deleteMany();
  await db.goodsReceipt.deleteMany();
  await db.pOLine.deleteMany();
  await db.purchaseOrder.deleteMany();
  await db.supplier.deleteMany();

  const [acme, bolt, cedar] = await Promise.all([
    db.supplier.create({
      data: { name: 'Acme Office Supplies', vatNumber: 'GB123456789' },
    }),
    db.supplier.create({
      data: { name: 'Bolt Ltd', vatNumber: 'GB987654321' },
    }),
    db.supplier.create({
      data: { name: 'Cedar Catering', vatNumber: 'GB555000111' },
    }),
  ]);

  // poNumber, supplier, lines [sku, description, qty, unit pence], receipts [[sku, qty]]
  const pos = [
    {
      poNumber: 'PO-1001',
      supplierId: acme.id,
      lines: [
        ['DESK-02', 'Standing desk', 10, 32000],
        ['LAMP-05', 'Desk lamp', 20, 2500],
      ],
      receipts: [
        [
          ['DESK-02', 10],
          ['LAMP-05', 20],
        ],
      ],
    },
    {
      poNumber: 'PO-1042',
      supplierId: acme.id,
      lines: [['CHAIR-01', 'Ergonomic office chair', 100, 5000]],
      // Two deliveries: 60 then 35. 95 in total.
      receipts: [[['CHAIR-01', 60]], [['CHAIR-01', 35]]],
    },
    {
      poNumber: 'PO-1050',
      supplierId: bolt.id,
      lines: [
        ['CABLE-10', 'Cat6 cable, 10m', 50, 650],
        ['SWITCH-24', '24-port switch', 2, 18000],
      ],
      receipts: [
        [
          ['CABLE-10', 50],
          ['SWITCH-24', 2],
        ],
      ],
    },
    {
      poNumber: 'PO-1063',
      supplierId: cedar.id,
      lines: [['COFFEE-1K', 'Coffee beans, 1kg', 30, 1800]],
      receipts: [[['COFFEE-1K', 30]]],
    },
  ] as const;

  for (const p of pos) {
    await db.purchaseOrder.create({
      data: {
        poNumber: p.poNumber,
        supplierId: p.supplierId,
        lines: {
          create: p.lines.map(
            ([sku, description, qtyOrdered, unitPricePence]) => ({
              sku,
              description,
              qtyOrdered,
              unitPricePence,
            }),
          ),
        },
        receipts: {
          create: p.receipts.map((r) => ({
            lines: {
              create: r.map(([sku, qtyReceived]) => ({ sku, qtyReceived })),
            },
          })),
        },
      },
    });
  }

  // Pre-processed invoices, run through the same matcher the app uses.
  const invoices = [
    {
      supplier: bolt,
      invoiceNumber: 'BOLT-0790',
      poNumber: 'PO-1050',
      invoiceDate: '2026-11-18',
      lines: [
        {
          sku: 'CABLE-10',
          description: 'Cat6 cable, 10m',
          qty: 50,
          unitPricePence: 650,
        },
        {
          sku: 'SWITCH-24',
          description: '24-port switch',
          qty: 2,
          unitPricePence: 18000,
        },
      ],
    },
    {
      supplier: cedar,
      invoiceNumber: 'CC-3310',
      poNumber: 'PO-1063',
      invoiceDate: '2026-11-19',
      lines: [
        {
          sku: 'COFFEE-1K',
          description: 'Coffee beans, 1kg',
          qty: 30,
          unitPricePence: 1950,
        },
        {
          sku: 'MILK-2L',
          description: 'Oat milk, 2L',
          qty: 12,
          unitPricePence: 300,
        },
      ],
    },
  ];

  for (const inv of invoices) {
    const po = await db.purchaseOrder.findUniqueOrThrow({
      where: { poNumber: inv.poNumber },
      include: { lines: true, receipts: { include: { lines: true } } },
    });
    const exceptions = matchInvoice({
      invoice: { supplierId: inv.supplier.id, lines: inv.lines },
      po,
      receipts: po.receipts,
      isDuplicate: false,
    });
    const status = exceptions.length ? 'NEEDS_REVIEW' : 'APPROVED';

    const created = await db.invoice.create({
      data: {
        supplierId: inv.supplier.id,
        supplierName: inv.supplier.name,
        invoiceNumber: inv.invoiceNumber,
        poNumber: inv.poNumber,
        invoiceDate: new Date(inv.invoiceDate),
        totalPence: inv.lines.reduce((t, l) => t + l.qty * l.unitPricePence, 0),
        status,
        lines: { create: inv.lines },
      },
      include: { lines: true },
    });
    await db.matchException.createMany({
      data: exceptions.map((e) => ({
        invoiceId: created.id,
        invoiceLineId: created.lines.find((l) => l.sku === e.sku)?.id,
        type: e.type,
        expected: e.expected,
        actual: e.actual,
      })),
    });
    await db.auditLog.createMany({
      data: [
        {
          invoiceId: created.id,
          actor: 'Seed',
          action: 'extracted',
          toStatus: 'EXTRACTED',
        },
        {
          invoiceId: created.id,
          actor: 'Matcher',
          action: exceptions.length ? 'flagged' : 'auto-approved',
          fromStatus: 'EXTRACTED',
          toStatus: status,
          note: exceptions.map((e) => e.type).join(', ') || null,
        },
      ],
    });
  }

  console.log('Seeded 3 suppliers, 4 POs, 2 invoices');
};

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
