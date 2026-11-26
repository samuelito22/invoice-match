import { execSync } from 'node:child_process';

import { PrismaClient } from '@prisma/client';

import { TEST_SCHEMA, testDatabaseUrl } from './test-database-url';

// Rebuilds the test schema from the migrations and seeds it, once per run.
export default async () => {
  const url = testDatabaseUrl();
  // Guard: only ever drop the dedicated test schema.
  if (new URL(url).searchParams.get('schema') !== TEST_SCHEMA) {
    throw new Error(`Refusing to reset a schema other than ${TEST_SCHEMA}`);
  }

  const db = new PrismaClient({ datasourceUrl: url });
  await db.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "${TEST_SCHEMA}" CASCADE`);
  await db.$executeRawUnsafe(`CREATE SCHEMA "${TEST_SCHEMA}"`);
  await db.$disconnect();

  const env = { ...process.env, DATABASE_URL: url };
  const run = (cmd: string) => {
    try {
      execSync(cmd, { env, stdio: 'pipe' });
    } catch (err) {
      const { stdout, stderr } = err as { stdout?: Buffer; stderr?: Buffer };
      throw new Error(`Test DB setup failed: ${cmd}\n${stdout}\n${stderr}`);
    }
  };
  run('npx prisma migrate deploy');
  run('npx tsx prisma/seed.ts');
};
