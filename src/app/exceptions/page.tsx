import {
  ExceptionQueueFilters,
  ExceptionQueueTable,
} from '@/feature/exceptions';
import { getExceptionQueue } from '@/feature/exceptions/lib/get-exception-queue';
import { EXCEPTION_TYPE } from '@/shared/lib/labels';
import type { ExceptionType } from '@/shared/types/domain';
import { Heading } from '@/shared/ui/typography';

export const dynamic = 'force-dynamic';

const STATUSES = ['OPEN', 'ON_HOLD'] as const;

const ExceptionsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; status?: string }>;
}) => {
  const sp = await searchParams;
  // Ignore anything that isn't a known value instead of erroring.
  const type =
    sp.type && sp.type in EXCEPTION_TYPE
      ? (sp.type as ExceptionType)
      : undefined;
  const status = STATUSES.find((s) => s === sp.status);

  const rows = await getExceptionQueue({ type, status });

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 p-6">
      <Heading variant="page">Exceptions</Heading>
      <ExceptionQueueFilters />
      <ExceptionQueueTable rows={rows} />
    </main>
  );
};

export default ExceptionsPage;
