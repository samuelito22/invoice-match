'use client';

import { useTransition } from 'react';

import { NativeSelect, NativeSelectOption } from '@/shared/ui/native-select';

import { setActorAction } from '../lib/set-actor-action';

export const ActingAsSelect = ({
  actor,
  actors,
}: {
  actor: string;
  actors: readonly string[];
}) => {
  const [pending, startTransition] = useTransition();

  return (
    <label className="text-text-subtle flex items-center gap-2 text-sm">
      Acting as
      <NativeSelect
        size="sm"
        className="w-56"
        defaultValue={actor}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value;
          startTransition(() => setActorAction(next));
        }}
      >
        {actors.map((a) => (
          <NativeSelectOption key={a} value={a}>
            {a}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </label>
  );
};
