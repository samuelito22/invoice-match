import 'server-only';
import { generateObject } from 'ai';

import { extractionModel } from '@/shared/lib/ai';

import { extractedInvoiceSchema } from '../schemas/extracted-invoice-schema';

// The one AI step: read a PDF into a typed, Zod-validated object.
// Throws if the model's output doesn't fit the schema.
export const extractInvoice = async (pdf: Uint8Array) => {
  const { object } = await generateObject({
    model: extractionModel,
    schema: extractedInvoiceSchema,
    temperature: 0,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: 'Extract this supplier invoice. Copy SKUs, invoice and PO numbers exactly as printed. Prices are in pounds.',
          },
          {
            type: 'file',
            data: pdf,
            mediaType: 'application/pdf',
            filename: 'invoice.pdf',
          },
        ],
      },
    ],
  });
  return object;
};
