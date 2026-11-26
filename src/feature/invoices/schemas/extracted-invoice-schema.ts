import * as z from 'zod';

// What the model fills in from the PDF. Prices come back in pounds, as printed;
// toPence() converts them once, so floats never reach the database.
export const extractedInvoiceSchema = z.object({
  supplierName: z.string().describe('Company that issued the invoice'),
  invoiceNumber: z.string().describe('Invoice number, e.g. INV-551'),
  invoiceDate: z.iso.date().describe('Invoice date as YYYY-MM-DD'),
  poNumber: z
    .string()
    .describe('Purchase order reference, e.g. PO-1042. Empty if none'),
  lines: z
    .array(
      z.object({
        sku: z.string().describe('Product code / SKU'),
        description: z.string(),
        qty: z.number().int().nonnegative(),
        unitPrice: z.number().nonnegative().describe('Unit price in pounds'),
      }),
    )
    .min(1),
  total: z.number().nonnegative().describe('Invoice total in pounds'),
});

export type ExtractedInvoice = z.infer<typeof extractedInvoiceSchema>;

export const toPence = (pounds: number) => Math.round(pounds * 100);
