# InvoiceMatch

InvoiceMatch stops finance teams paying for things they didn't order or didn't receive.

An accounts payable clerk uploads a supplier invoice PDF. AI reads the PDF and pulls out the line items. Plain, tested code then checks every line against the purchase order (what was agreed) and the goods receipts (what actually arrived). Clean invoices are approved automatically. Anything that doesn't match goes to an exceptions queue, where a person approves, rejects or holds it. Every decision is written to an audit log.

## Example

PO-1042 orders 100 chairs at £50. The warehouse receives 95. The supplier invoices 100 chairs at £52.

InvoiceMatch raises two exceptions:

- **Quantity not received:** 100 billed, 95 received.
- **Price variance:** £52 billed against £50 agreed (4%, above the 2% tolerance).

The invoice is held as *Needs review* until someone decides.

## Not just an LLM wrapper

AI does one narrow job: turning a messy PDF into a typed object, validated with Zod. Everything that decides whether money gets paid is deterministic:

- the data model (suppliers, POs, receipts, invoices, exceptions, audit log)
- the matching rules, a pure function with no database or AI calls
- the invoice and exception workflow states
- the append-only audit trail

## How it works

1. The clerk uploads an invoice PDF, or clicks **Try a sample invoice**.
2. AI extracts supplier, invoice number, date, PO reference and line items (SKU, description, quantity, unit price).
3. The invoice is saved as `EXTRACTED` and the matcher runs.
4. The matcher finds the PO and its receipts, compares each line and records any exceptions.
5. No exceptions: the invoice becomes `APPROVED`. Any exception: `NEEDS_REVIEW`.
6. The clerk reviews each exception (expected vs actual, side by side) and approves, rejects or holds it with a note.
7. Once every exception is resolved, the invoice moves to `APPROVED` or `REJECTED`.
8. Every status change is logged: who, what, from, to, when and the note.

There is no login. A clerk is picked from an **Acting as** dropdown, and that name is recorded in the audit log.

## Matching rules

All rules live in [`src/feature/invoices/lib/matching.ts`](src/feature/invoices/lib/matching.ts) as `matchInvoice()`.

| Exception | Raised when | Example |
| --- | --- | --- |
| `MISSING_PO` | The invoice's PO number doesn't exist | Invoice cites PO-9999 |
| `DUPLICATE_INVOICE` | Same supplier and invoice number already uploaded | INV-551 uploaded twice |
| `SUPPLIER_MISMATCH` | Invoice supplier differs from the PO's supplier | PO is Acme, invoice is Bolt Ltd |
| `UNKNOWN_LINE` | An invoiced SKU isn't on the PO | Billed for SKU-77, never ordered |
| `PRICE_VARIANCE` | Unit price differs from the PO by more than 2% | Agreed £50, billed £52 |
| `QTY_NOT_RECEIVED` | Total billed quantity for a SKU exceeds what was received | Billed 100, received 95 |

Quantities are checked as a running total per SKU, so splitting one SKU across several invoice lines can't slip past the received quantity.

## Screens

- **Invoices (home):** upload, sample invoices, counts (Approved, Needs review, Rejected, £ blocked) and the invoice list.
- **Invoice detail:** invoice vs PO vs received for each line with mismatches highlighted, the exceptions with Approve / Reject / Hold, and the audit timeline.
- **Exceptions queue:** every open exception across all invoices, filterable by type.
- **Purchase orders:** read-only list of the POs and receipts invoices are matched against.

## Tech stack

| Layer | Choice |
| --- | --- |
| App | Next.js (App Router), React 19, TypeScript |
| Database | PostgreSQL with Prisma |
| UI | Tailwind CSS and shadcn/ui |
| AI | Vercel AI SDK `generateObject` via OpenRouter, validated with Zod |
| Tests | Vitest |

One app, one database, one deploy. Server Actions and Prisma do the work; there is no separate backend.

## Getting started

Requirements: Node 20+, pnpm 10 and a PostgreSQL database.

```bash
pnpm install
cp .env.example .env          # then fill in DATABASE_URL and OPENROUTER_API_KEY
pnpm prisma migrate deploy    # create the tables
pnpm db:seed                  # suppliers, POs, receipts and a few processed invoices
pnpm dev                      # http://localhost:3000
```

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `OPENROUTER_API_KEY` | Yes | Used for PDF extraction |
| `OPENROUTER_MODEL` | No | Any OpenRouter model that reads PDFs (defaults to a Claude model) |

### Sample invoices

Three PDFs in [`public/samples`](public/samples), each built to hit a different outcome:

| Sample | Matches against | Expected result |
| --- | --- | --- |
| `clean-invoice.pdf` | PO-1001, fully received | Auto-approved |
| `price-and-qty.pdf` | PO-1042: 100 chairs at £50, 95 received | `PRICE_VARIANCE` and `QTY_NOT_RECEIVED` |
| `missing-po.pdf` | Cites PO-9999 | `MISSING_PO` |

Regenerate them with `pnpm samples`.

## Tests

```bash
pnpm test        # unit tests: matcher, schemas, money, exception roll-up
pnpm test:api    # API and query tests against a test database
pnpm test:ai     # live extraction test (calls the model, needs an API key)
pnpm test:all    # everything
```

## Key decisions

- **Pure matcher.** `matchInvoice()` takes the invoice, PO and receipts as arguments and returns exceptions. No database, no AI, so every rule has a direct unit test.
- **Money is integer pence.** No floats anywhere. Formatting to pounds only happens at the edge.
- **AI for extraction only.** The model reads the PDF; it never decides whether to pay.
- **Duplicates are saved, then flagged.** A duplicate invoice isn't silently rejected by a database constraint. It's stored with a `DUPLICATE_INVOICE` exception so a person sees it.
- **Unknown POs are kept as text.** The invoice stores the PO number it cites, so a missing PO can still be recorded and shown.
- **Append-only audit log.** Rows are never updated or deleted.

The code layout and import rules are in [ARCHITECTURE.md](ARCHITECTURE.md).

## What's next

- Real authentication, roles and multi-tenant organisations
- Partial deliveries spread across many receipts over time
- ERP integrations (Xero, SAP, QuickBooks)
- Invoice ingestion by email
- Currency conversion and VAT rules
- Storing the original PDF alongside the extracted data
- Payment runs and bank file export
