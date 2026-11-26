import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

import { testDatabaseUrl } from './tests/support/test-database-url';

// Vitest doesn't load .env into process.env. The API tests need DATABASE_URL.
try {
  process.loadEnvFile('.env');
} catch {
  // No .env: unit tests still run; the API project fails with a clear message.
}

const src = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// Two projects:
// - unit: pure logic, no DB, no network. `pnpm test`.
// - api: route handler and server actions against a real Postgres, in the
//   separate `invoicematch_test` schema. AI extraction is mocked. `pnpm test:api`.
export default defineConfig({
  resolve: {
    alias: {
      '@': src('./src'),
      // The real package throws outside a React Server Component bundle.
      'server-only': src('./tests/support/server-only.ts'),
    },
  },
  test: {
    environment: 'node',
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['tests/feature/**/*.test.ts', 'tests/shared/**/*.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'api',
          include: ['tests/api/**/*.test.ts'],
          globalSetup: ['tests/support/global-setup.ts'],
          setupFiles: ['tests/support/api-setup.ts'],
          env: {
            DATABASE_URL: process.env.DATABASE_URL ? testDatabaseUrl() : '',
          },
          // One shared test database: run files one at a time.
          fileParallelism: false,
          testTimeout: 30_000,
          hookTimeout: 120_000,
        },
      },
    ],
  },
});
