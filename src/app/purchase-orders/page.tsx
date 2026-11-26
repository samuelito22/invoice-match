import { PurchaseOrderCard } from '@/feature/purchase-orders';
import { getPurchaseOrders } from '@/feature/purchase-orders/lib/get-purchase-orders';
import { Heading, Text } from '@/shared/ui/typography';

export const dynamic = 'force-dynamic';

const PurchaseOrdersPage = async () => {
  const pos = await getPurchaseOrders();

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <Heading variant="page">Purchase orders</Heading>
        <Text variant="subtle">
          What invoices are matched against: agreed prices and quantities, and
          what has actually been delivered.
        </Text>
      </div>
      {pos.length ? (
        pos.map((po) => <PurchaseOrderCard key={po.id} po={po} />)
      ) : (
        <Text variant="subtle">No purchase orders. Run pnpm db:seed.</Text>
      )}
    </main>
  );
};

export default PurchaseOrdersPage;
