# InvoiceMatch: 1-hour build scope

Nov 26, 2026 · @Samuel Edorodion

## What we're building

InvoiceMatch stops finance teams paying for things they didn't order or didn't receive. An accounts payable clerk uploads a supplier invoice PDF. AI extracts the line items, then plain code checks them against the purchase order (what we agreed to buy) and the delivery receipts (what actually arrived). Clean invoices are approved automatically. Mismatches land in an exceptions queue where a person approves or rejects them, and every decision is logged.

**Why it isn't an LLM wrapper:** AI does one narrow job (reading a messy PDF). The value is the data model, the deterministic matching rules, the workflow states and the audit trail.

**Example:** PO-1042 orders 100 chairs at £50. The warehouse receives 95. The invoice bills 100 at £52. The app flags a quantity exception (billed 5 not received) and a price exception (£2 over agreed), and blocks £450 of overpayment until someone decides.

## Core user flow

One user role: an AP (accounts payable) clerk, picked from an "Acting as" dropdown instead of real login.

1. Clerk uploads an invoice PDF, or clicks "Try a sample invoice".
2. AI extracts supplier, invoice number, date, PO reference and line items (SKU, description, quantity, unit price) into a typed object, validated with Zod.
3. The app saves the invoice with status Extracted and runs the matcher.
4. The matcher finds the PO and its receipts, compares each line, and writes any exceptions.
5. No exceptions: status becomes Approved. Any exception: status becomes Needs review.
6. Clerk opens the exceptions queue, sees expected vs actual side by side, and approves, rejects or holds with a note.
7. When every exception on an invoice is resolved, the invoice moves to Approved or Rejected.
8. Every status change is written to the audit log (who, what, from, to, when, note).

## Scope for 1 hour

| In scope | Out of scope (put in README "Next steps") |
| --- | --- |
| Invoice upload + AI extraction | Real auth, roles, multi-tenant orgs |
| Matcher as a pure, tested function | Partial deliveries across many receipts over time |
| Exceptions queue with approve / reject / hold | ERP integrations (Xero, SAP, QuickBooks) |
| Audit log per invoice | Email ingestion of invoices |
| Seeded suppliers, POs, receipts | Currency conversion, VAT rules |
| 2–3 sample invoice PDFs | Storing the original PDF file |
| Simple dashboard counts | Payment runs / bank files |

Rule: if it isn't on the left, don't build it. Stop adding features at minute 45.

## Tech stack

One Next.js app, one database, one deploy. No separate backend.

| Layer | Choice | Why |
| --- | --- | --- |
| App | Next.js (App Router) + TypeScript | Frontend + server actions in one repo |
| Database | Postgres on Supabase or Neon | Free, hosted, ready in 2 minutes |
| ORM | Prisma | Readable schema; reviewers see the data model at a glance |
| UI | Tailwind + shadcn/ui (Table, Badge, Dialog, Tabs, Sonner) | Clean enterprise look for free |
| AI | Vercel AI SDK `generateObject` + `@ai-sdk/anthropic` + Zod | Typed, validated extraction from the PDF |
| Tests | Vitest | Fast tests for the matcher |
| Deploy | Vercel | Live URL from the GitHub repo in minutes |

Gotchas: set `export const maxDuration = 60` on the extraction route; store money as integer pence, never floats; keep the API key in Vercel env vars, never in the repo.

## Data model

Nine tables. Money in pence (Int). Check this schema yourself before letting the agent build UI.

| Model | Key fields | Notes |
| --- | --- | --- |
| Supplier | id, name, vatNumber | Seeded |
| PurchaseOrder | id, poNumber (unique), supplierId, status, createdAt | Seeded |
| POLine | id, poId, sku, description, qtyOrdered, unitPricePence | Seeded |
| GoodsReceipt | id, poId, receivedAt | Seeded; a PO can have several |
| ReceiptLine | id, receiptId, sku, qtyReceived | Seeded |
| Invoice | id, supplierId, invoiceNumber, poNumber, invoiceDate, totalPence, status | Unique on (supplierId, invoiceNumber) to catch duplicates |
| InvoiceLine | id, invoiceId, sku, description, qty, unitPricePence | From AI extraction |
| MatchException | id, invoiceId, invoiceLineId?, type, expected, actual, status, resolvedBy?, note? | One row per problem |
| AuditLog | id, invoiceId, actor, action, fromStatus, toStatus, note, createdAt | Append-only |

Invoice status: `EXTRACTED → APPROVED` or `EXTRACTED → NEEDS_REVIEW → APPROVED / REJECTED`. Exception status: `OPEN → ACCEPTED / REJECTED / ON_HOLD`.

## Matching rules

The matcher is a pure function in `lib/matching.ts`: `matchInvoice(invoice, po, receipts) → Exception[]`. No database calls and no AI inside it, so it's easy to test.

| Exception type | Rule | Example |
| --- | --- | --- |
| MISSING\_PO | Invoice PO number not found | Invoice cites PO-9999 |
| DUPLICATE\_INVOICE | Same supplier + invoice number already exists | INV-551 uploaded twice |
| SUPPLIER\_MISMATCH | Invoice supplier ≠ PO supplier | PO is Acme, invoice is Bolt Ltd |
| UNKNOWN\_LINE | Invoice SKU not on the PO | Billed for SKU-77, never ordered |
| PRICE\_VARIANCE | Invoice unit price differs from PO by more than 2% | Agreed £50, billed £52 (4%) |
| QTY\_NOT\_RECEIVED | Invoice qty > total qty received for that SKU | Billed 100, received 95 |

Constants at the top of the file: `PRICE_TOLERANCE = 0.02`. Write one Vitest test per row above, plus a clean-match test that returns no exceptions.

## Screens

Four screens. Build them in this order; the last one is optional.

1. **Invoices (home):** upload box + "Try a sample invoice" buttons, counts at the top (Approved, Needs review, Rejected, £ blocked), table of invoices with status badges.
2. **Invoice detail:** header (supplier, PO, total, status), a line-by-line table showing invoice vs PO vs received with mismatched cells highlighted, exceptions list with Approve / Reject / Hold buttons and a note field, audit log timeline at the bottom.
3. **Exceptions queue:** every OPEN exception across all invoices, filterable by type, each linking to its invoice.
4. **Purchase orders (optional):** read-only list of seeded POs and receipts, so reviewers can see what invoices are matched against.

## Seed data and sample invoices

Reviewers should see the app working within 10 seconds of opening it. Seed 3 suppliers, 4 POs and their receipts, and put 3 sample invoice PDFs in `/public/samples`, each designed to hit a different outcome:

| Sample | Matches against | Expected result |
| --- | --- | --- |
| clean-invoice.pdf | PO-1001, fully received | Auto-approved |
| price-and-qty.pdf | PO-1042: 100 chairs at £50, 95 received | PRICE\_VARIANCE + QTY\_NOT\_RECEIVED |
| missing-po.pdf | Cites PO-9999 | MISSING\_PO |

Quickest way to make the PDFs: ask the agent to write a small script that generates them (for example with `pdfkit`) as one of the first tasks, so they're in the logs and the repo. Also pre-seed 1–2 processed invoices so the dashboard isn't empty on first load.

## The hour, minute by minute

Before starting the timer: log into GitHub, Vercel and Supabase/Neon, and have your Anthropic API key ready. Don't write any code beforehand.

| Minutes | Do | Done when |
| --- | --- | --- |
| 0–5 | `create-next-app`, write `CLAUDE.md` with the spec, start Claude Code in plan mode | Agent has a plan you agree with |
| 5–12 | Prisma schema + migration + seed script; review the schema yourself | `prisma db seed` works, data visible |
| 12–20 | Matcher + Vitest tests | All tests pass |
| 20–25 | Push to GitHub, deploy to Vercel with env vars | Live URL loads (deploy early!) |
| 25–38 | Upload + AI extraction route + sample PDFs | Sample invoice becomes saved lines + exceptions |
| 38–48 | Invoice detail + exceptions actions + audit log | Approve/reject works and is logged |
| 48–53 | Dashboard counts, exceptions queue page | Home page looks alive |
| 53–57 | Redeploy, click through every sample on the live URL, fix bugs | All 3 samples behave as expected live |
| 57–60 | README, `/export` logs, commit, push | Repo + live link + logs ready |

Running late? Drop the exceptions queue page and the PO page first. Never drop the live deploy or the tests.

## Working with Claude Code (and the logs)

The logs are a graded deliverable, so your steering should be visible in them.

**How to submit the logs**

1. Do the whole build in Claude Code in the terminal, in one session if you can. Avoid `/clear`, because it splits the history.
2. At the end, type `/export` and choose to save it to a file, e.g. `logs/claude-code-session.txt` in the repo.
3. Commit it, and also attach the file (or link to it in the repo) in your reply to Alex.
4. If you had to start more than one session, export each one and number them. Don't edit, trim or reorder anything.

**What good steering looks like in the logs**

- Start with context: point the agent at `CLAUDE.md` (product, data model, rules, stack, out of scope).
- Ask for a plan first, then approve or change it.
- Review the schema and the matcher before the UI, and say what you changed and why.
- Ask it to run the tests and the build, not just to write code.
- Push back when it overbuilds or guesses ("no auth, use the Acting-as dropdown", "money in pence, not floats").
- Keep prompts short and specific: one task at a time.

## Submission checklist

- [ ] Live URL works in an incognito window
- [ ] All 3 sample invoices give the expected result on the live site
- [ ] Approve / reject writes to the audit log
- [ ] Tests pass (`npm test`)
- [ ] No API keys in the repo
- [ ] README: what it does, how to run it, key decisions (pure matcher, pence, AI only for extraction), what's next (auth, ERP integration, email ingestion, partial deliveries)
- [ ] Logs exported with `/export`, committed unedited
- [ ] Reply to Alex with the GitHub repo URL, live URL and logs
