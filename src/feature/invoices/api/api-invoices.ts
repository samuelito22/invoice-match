import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { NextResponse } from 'next/server';

import { getActor } from '@/shared/lib/actor';

import { extractInvoice } from '../lib/extract-invoice';
import { processInvoice } from '../lib/process-invoice';
import { SAMPLES } from '../lib/samples';

const MAX_BYTES = 10 * 1024 * 1024;

const bad = (error: string, status = 400) =>
  NextResponse.json({ error }, { status });

// POST /api/invoices, multipart: either `file` (a PDF) or `sample` (a sample name).
export const POST = async (req: Request) => {
  const form = await req.formData().catch(() => null);
  if (!form) return bad('Send multipart form data');

  let pdf: Uint8Array;
  const sample = form.get('sample');
  const file = form.get('file');

  if (typeof sample === 'string') {
    // Allowlist only, so the name can't walk the filesystem.
    if (!SAMPLES.some((s) => s.name === sample)) return bad('Unknown sample');
    pdf = await readFile(
      path.join(process.cwd(), 'public', 'samples', `${sample}.pdf`),
    );
  } else if (file instanceof File) {
    if (file.type !== 'application/pdf') return bad('Upload a PDF');
    if (file.size > MAX_BYTES) return bad('PDF is over 10 MB');
    pdf = new Uint8Array(await file.arrayBuffer());
  } else {
    return bad('Attach a PDF or pick a sample');
  }

  let extracted;
  try {
    extracted = await extractInvoice(pdf);
  } catch (err) {
    console.error('Invoice extraction failed', err);
    return bad("Couldn't read that invoice", 422);
  }

  const result = await processInvoice(extracted, await getActor());
  return NextResponse.json(result, { status: 201 });
};
