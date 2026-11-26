'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';

import { queryConfig } from '@/shared/lib/react-query/config';

// One client per browser session. A module-level client would be shared
// between users on the server.
export const QueryProvider = ({ children }: { children: ReactNode }) => {
  const [client] = useState(
    () => new QueryClient({ defaultOptions: queryConfig }),
  );

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};
