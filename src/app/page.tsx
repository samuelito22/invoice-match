import { InvoiceStats, InvoiceTable, InvoiceUpload } from '@/feature/invoices';
import { getDashboard } from '@/feature/invoices/lib/get-dashboard';
import { Heading } from '@/shared/ui/typography';

// Counts and the table must reflect the latest uploads on every request.
export const dynamic = 'force-dynamic';

const Home = async () => {
  const { stats, invoices } = await getDashboard();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 p-6">
      <Heading variant="page">Invoices</Heading>
      <InvoiceStats stats={stats} />
      <InvoiceUpload />
      <InvoiceTable invoices={invoices} />
    </main>
  );
};

export default Home;
