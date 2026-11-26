import { afterAll, beforeEach, vi } from 'vitest';

import { db } from '@/shared/lib/db';

import { cookieJar, resetRequestContext, revalidated } from './request-context';

// Runs before every API test file (setupFiles in vitest.config.ts).

// Server code reads cookies and revalidates paths through Next.js, which only
// works inside a real request. These stand-ins record what happened instead.
vi.mock('next/headers', () => ({
  cookies: async () => ({
    get: (name: string) =>
      cookieJar.has(name) ? { name, value: cookieJar.get(name)! } : undefined,
    set: (name: string, value: string) => void cookieJar.set(name, value),
  }),
}));

vi.mock('next/cache', () => ({
  revalidatePath: (path: string) => void revalidated.push(path),
}));

// The AI step is mocked: each test decides what "the model read".
// tests/api/extract-invoice.live.test.ts calls the real one.
vi.mock('@/feature/invoices/lib/extract-invoice', () => ({
  extractInvoice: vi.fn(),
}));

beforeEach(() => {
  resetRequestContext();
  vi.clearAllMocks();
});

afterAll(async () => {
  await db.$disconnect();
});
