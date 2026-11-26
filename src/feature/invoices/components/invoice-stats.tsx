import Link from 'next/link';

import { formatPence } from '@/shared/lib/money';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from '@/shared/ui/card';

type Stats = {
  approved: number;
  needsReview: number;
  rejected: number;
  openExceptions: number;
  /** Total of invoices waiting on review: money not paid until someone decides. */
  blockedPence: number;
};

export const InvoiceStats = ({ stats }: { stats: Stats }) => {
  const items = [
    { label: 'Approved', value: stats.approved },
    { label: 'Needs review', value: stats.needsReview, href: '/exceptions' },
    { label: 'Rejected', value: stats.rejected },
    {
      label: 'Open exceptions',
      value: stats.openExceptions,
      href: '/exceptions',
    },
    { label: '£ blocked', value: formatPence(stats.blockedPence) },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
      {items.map((s) => {
        const card = (
          <Card className="h-full">
            <CardHeader>
              <CardDescription>{s.label}</CardDescription>
            </CardHeader>
            <CardContent className="text-2xl font-semibold tabular-nums">
              {s.value}
            </CardContent>
          </Card>
        );
        return s.href ? (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-lg transition-opacity hover:opacity-80"
          >
            {card}
          </Link>
        ) : (
          <div key={s.label}>{card}</div>
        );
      })}
    </div>
  );
};
