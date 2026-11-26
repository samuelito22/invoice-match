import NextTopLoader from 'nextjs-toploader';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import type { ReactNode } from 'react';

import { LocaleProvider } from '@/shared/ui/locale';
import { Toaster } from '@/shared/ui/sonner';
import { TooltipProvider } from '@/shared/ui/tooltip';

import { QueryProvider } from './query-provider';

// Every provider the whole app needs, in one place. Surface-only ones
// (SidebarProvider, current user) belong in that surface's layout instead.
export const AppProviders = ({ children }: { children: ReactNode }) => (
  <QueryProvider>
    <NuqsAdapter>
      {/* A fixed locale keeps server and browser date/number output equal. */}
      <LocaleProvider locale="en-US">
        <TooltipProvider>
          <NextTopLoader
            color="#2399dd"
            height={3}
            shadow={false}
            showSpinner={false}
          />
          {children}
          <Toaster />
        </TooltipProvider>
      </LocaleProvider>
    </NuqsAdapter>
  </QueryProvider>
);
