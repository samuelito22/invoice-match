'use client';

import { useState, useTransition } from 'react';

import { Button } from '@/shared/ui/button';
import { toast } from '@/shared/ui/sonner';
import { Textarea } from '@/shared/ui/textarea';

import { resolveExceptionAction } from '../lib/resolve-exception-action';
import type { Decision } from '../schemas/resolve-exception-schema';

export const ExceptionActions = ({
  exceptionId,
  canHold,
}: {
  exceptionId: string;
  /** An exception already on hold can't be held again. */
  canHold: boolean;
}) => {
  const [note, setNote] = useState('');
  const [pending, startTransition] = useTransition();

  const decide = (decision: Decision) =>
    startTransition(async () => {
      const res = await resolveExceptionAction({ exceptionId, decision, note });
      if (!res.ok) toast.error(res.error);
      else setNote('');
    });

  return (
    <div className="flex flex-col gap-2">
      <Textarea
        aria-label="Note"
        placeholder="Note (required to reject or hold)"
        rows={2}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        disabled={pending}
      />
      <div className="flex flex-wrap gap-2">
        <Button size="sm" disabled={pending} onClick={() => decide('ACCEPTED')}>
          Approve
        </Button>
        <Button
          size="sm"
          variant="destructive"
          disabled={pending}
          onClick={() => decide('REJECTED')}
        >
          Reject
        </Button>
        {canHold && (
          <Button
            size="sm"
            variant="outline"
            disabled={pending}
            onClick={() => decide('ON_HOLD')}
          >
            Hold
          </Button>
        )}
      </div>
    </div>
  );
};
