import { EXCEPTION_STATUS, EXCEPTION_TYPE } from '@/shared/lib/labels';
import type { ExceptionStatus, ExceptionType } from '@/shared/types/domain';
import { Badge } from '@/shared/ui/badge';
import { Card, CardContent } from '@/shared/ui/card';
import { Text } from '@/shared/ui/typography';

import { ExceptionActions } from './exception-actions';

type Row = {
  id: string;
  type: ExceptionType;
  status: ExceptionStatus;
  expected: string;
  actual: string;
  resolvedBy: string | null;
  note: string | null;
  invoiceLine: { sku: string } | null;
};

export const ExceptionList = ({
  exceptions,
  canAct,
}: {
  exceptions: Row[];
  /** False once the invoice has left review: decisions are final. */
  canAct: boolean;
}) => {
  if (!exceptions.length) {
    return <Text variant="subtle">No exceptions. This invoice matched.</Text>;
  }

  return (
    <div className="flex flex-col gap-3">
      {exceptions.map((e) => {
        const actionable =
          canAct && (e.status === 'OPEN' || e.status === 'ON_HOLD');
        return (
          <Card key={e.id} size="sm">
            <CardContent className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{EXCEPTION_TYPE[e.type]}</span>
                {e.invoiceLine && (
                  <Text as="span" size="sm" variant="subtle">
                    {e.invoiceLine.sku}
                  </Text>
                )}
                <Badge variant={EXCEPTION_STATUS[e.status].variant}>
                  {EXCEPTION_STATUS[e.status].label}
                </Badge>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-text-subtle">Expected</dt>
                  <dd>{e.expected}</dd>
                </div>
                <div>
                  <dt className="text-text-subtle">Actual</dt>
                  <dd className="text-text-danger font-medium">{e.actual}</dd>
                </div>
              </dl>

              {e.resolvedBy && (
                <Text size="sm" variant="subtle">
                  {EXCEPTION_STATUS[e.status].label} by {e.resolvedBy}
                  {e.note ? `: "${e.note}"` : ''}
                </Text>
              )}

              {actionable && (
                <ExceptionActions
                  exceptionId={e.id}
                  canHold={e.status === 'OPEN'}
                />
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
