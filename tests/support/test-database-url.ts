// The API tests never touch the app's data: they use their own Postgres
// schema in the same database, dropped and rebuilt on every run.
export const TEST_SCHEMA = 'invoicematch_test';

export const testDatabaseUrl = () => {
  const base = process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL;
  if (!base) {
    throw new Error(
      'API tests need DATABASE_URL (or TEST_DATABASE_URL) in .env',
    );
  }
  const url = new URL(base);
  url.searchParams.set('schema', TEST_SCHEMA);
  return url.toString();
};
