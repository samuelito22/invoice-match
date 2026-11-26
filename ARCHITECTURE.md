# InvoiceMatch architecture

One Next.js App Router app, one database, one deploy. Same layout as the
Cloviana `app/`: [Feature-Driven Architecture](https://github.com/Klickbee/feature-driven-architecture).
`app/` owns URLs, `feature/` owns product behavior, `shared/` owns what no
feature owns.

```text
src/
  app/
    (clerk)/        # the one surface: an AP clerk (no auth, "Acting as" dropdown)
      page.tsx              # invoices home
      invoices/[id]/        # invoice detail
      exceptions/           # open exceptions queue
      purchase-orders/      # read-only POs and receipts (optional)
    api/            # route handlers re-exported from features
  feature/
    invoices/       # upload, extraction, list, detail
    matching/       # pure matcher (lib/matching.ts), no DB, no AI
    exceptions/     # queue, approve / reject / hold
    purchase-orders/
    audit-log/      # append-only timeline
      <layers>      # api/ components/ hooks/ lib/ queries/ options/
                    # schemas/ stores/ types/ index.ts  (only what is needed)
  shared/
    ui/             # shadcn primitives
    lib/            # db (Prisma), env, money, tv, utils, react-query
    hooks/
    types/          # domain.ts: statuses and exception types
  providers/
  styles/
  types/
tests/              # mirrors src/
prisma/             # schema.prisma, seed.ts
public/samples/     # sample invoice PDFs
```

## Rules

- A feature never imports another feature. Shared vocabulary goes in `shared/`;
  features are composed in `app/`. Enforced in `eslint.config.js`.
- `app` imports `feature` and `shared`. `feature` imports `shared`. `shared`
  imports neither.
- Routes stay thin. Pages are Server Components that fetch through a feature's
  `lib/`. A route handler is a re-export from the feature. Exception:
  `export const maxDuration = 60` must sit in the route file itself.
- `lib/` holds Server Actions (`'use server'`) and server-only logic
  (`import 'server-only'`). `index.ts` never exports them.
- No separate backend: Server Actions and Prisma (`shared/lib/db.ts`) replace
  the Nest API and the `shared/lib/api` transport.
- Money is integer pence. Format with `shared/lib/money.ts` at the edge only.
- AI does extraction only (`generateObject` + Zod). Matching stays pure and tested.
- `shared/ui` and `styles/theme.css` are copied from Cloviana `app/`.
- Files and folders are kebab-case (enforced).
