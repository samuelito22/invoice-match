import { INVOICE_STATUS } from '@/shared/lib/labels';
import type { InvoiceStatus } from '@/shared/types/domain';
import { Text } from '@/shared/ui/typography';

type Row = {
  id: string;
  actor: string;
  action: string;
  fromStatus: InvoiceStatus | null;
  toStatus: InvoiceStatus | null;
  note: string | null;
  createdAt: Date;
};

const time = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const label = (s: InvoiceStatus | null) => (s ? INVOICE_STATUS[s].label : '-');

export const AuditTimeline = ({ entries }: { entries: Row[] }) => (
  <ol className="border-border-default flex flex-col gap-4 border-s ps-4">
    {entries.map((a) => (
      <li key={a.id} className="flex flex-col gap-0.5">
        <Text size="sm" variant="subtle">
          {time.format(a.createdAt)} · {a.actor}
        </Text>
        <Text weight="medium">{a.action}</Text>
        {a.fromStatus !== a.toStatus && (
          <Text size="sm" variant="subtle">
            {label(a.fromStatus)} → {label(a.toStatus)}
          </Text>
        )}
        {a.note && <Text size="sm">"{a.note}"</Text>}
      </li>
    ))}
  </ol>
);
