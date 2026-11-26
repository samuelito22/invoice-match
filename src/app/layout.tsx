import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';

import '@/styles/globals.css';
import { ActingAsSelect } from '@/feature/acting-as';
import { AppProviders } from '@/providers/app-providers';
import { ACTORS, getActor } from '@/shared/lib/actor';
import { inter } from '@/shared/lib/fonts';

export const metadata: Metadata = { title: 'InvoiceMatch' };

const RootLayout = async ({ children }: { children: ReactNode }) => (
  <html lang="en" className={inter.variable}>
    <body>
      <AppProviders>
        <header className="border-border-default border-b">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
            <nav className="flex items-center gap-6 text-sm">
              <Link href="/" className="text-text-default font-semibold">
                InvoiceMatch
              </Link>
              <Link
                href="/"
                className="text-text-subtle hover:text-text-default"
              >
                Invoices
              </Link>
              <Link
                href="/exceptions"
                className="text-text-subtle hover:text-text-default"
              >
                Exceptions
              </Link>
              <Link
                href="/purchase-orders"
                className="text-text-subtle hover:text-text-default"
              >
                Purchase orders
              </Link>
            </nav>
            <ActingAsSelect actor={await getActor()} actors={ACTORS} />
          </div>
        </header>
        {children}
      </AppProviders>
    </body>
  </html>
);

export default RootLayout;
