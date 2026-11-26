// Writes the 3 sample invoice PDFs to public/samples. Run: pnpm samples
// Each one is built to hit a different matcher outcome against the seed data.
import { createWriteStream } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

import PDFDocument from 'pdfkit';

type Line = {
  sku: string;
  description: string;
  qty: number;
  unitPrice: number;
};
type Sample = {
  file: string;
  supplier: string;
  vat: string;
  invoiceNumber: string;
  date: string;
  poNumber: string;
  lines: Line[];
};

const SAMPLES: Sample[] = [
  {
    file: 'clean-invoice.pdf',
    supplier: 'Acme Office Supplies',
    vat: 'GB123456789',
    invoiceNumber: 'INV-2001',
    date: '2026-11-20',
    poNumber: 'PO-1001',
    lines: [
      { sku: 'DESK-02', description: 'Standing desk', qty: 10, unitPrice: 320 },
      { sku: 'LAMP-05', description: 'Desk lamp', qty: 20, unitPrice: 25 },
    ],
  },
  {
    file: 'price-and-qty.pdf',
    supplier: 'Acme Office Supplies',
    vat: 'GB123456789',
    invoiceNumber: 'INV-2002',
    date: '2026-11-22',
    poNumber: 'PO-1042',
    lines: [
      {
        sku: 'CHAIR-01',
        description: 'Ergonomic office chair',
        qty: 100,
        unitPrice: 52,
      },
    ],
  },
  {
    file: 'missing-po.pdf',
    supplier: 'Bolt Ltd',
    vat: 'GB987654321',
    invoiceNumber: 'BOLT-0815',
    date: '2026-11-24',
    poNumber: 'PO-9999',
    lines: [
      {
        sku: 'CABLE-10',
        description: 'Cat6 cable, 10m',
        qty: 50,
        unitPrice: 6.5,
      },
    ],
  },
];

const gbp = (n: number) => `£${n.toFixed(2)}`;

const write = (s: Sample, outDir: string) =>
  new Promise<void>((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const out = createWriteStream(path.join(outDir, s.file));
    doc.pipe(out);
    out.on('finish', resolve);
    out.on('error', reject);

    doc.fontSize(22).text(s.supplier);
    doc.fontSize(10).fillColor('#555').text(`VAT ${s.vat}`).moveDown(1.5);
    doc.fillColor('#000').fontSize(16).text('INVOICE').moveDown(0.5);
    doc.fontSize(11);
    doc.text(`Invoice number: ${s.invoiceNumber}`);
    doc.text(`Invoice date: ${s.date}`);
    doc.text(`PO reference: ${s.poNumber}`);
    doc.text('Bill to: Northwind Finance Ltd').moveDown(1.5);

    const cols = [50, 140, 340, 400, 480];
    const row = (cells: string[], bold = false) => {
      const y = doc.y;
      doc.font(bold ? 'Helvetica-Bold' : 'Helvetica');
      cells.forEach((c, i) =>
        doc.text(c, cols[i], y, { width: (cols[i + 1] ?? 545) - cols[i] - 5 }),
      );
      doc.moveDown(0.6);
    };
    row(['SKU', 'Description', 'Qty', 'Unit price', 'Amount'], true);
    let total = 0;
    for (const l of s.lines) {
      const amount = l.qty * l.unitPrice;
      total += amount;
      row([l.sku, l.description, String(l.qty), gbp(l.unitPrice), gbp(amount)]);
    }
    doc.moveDown();
    doc
      .font('Helvetica-Bold')
      .text(`Total due: ${gbp(total)}`, 50, doc.y, { align: 'right' });
    doc.end();
  });

const main = async () => {
  const outDir = path.join(process.cwd(), 'public', 'samples');
  await mkdir(outDir, { recursive: true });
  for (const s of SAMPLES) await write(s, outDir);
  console.log(`Wrote ${SAMPLES.length} samples to ${outDir}`);
};

main();
