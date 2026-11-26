'use client';

import type React from 'react';

import { cn } from '@/shared/lib/utils';

export const Label = (props: React.ComponentProps<'label'>) => {
  const { className, ...rest } = props;

  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: association is via htmlFor or wrapping at the call site
    <label
      className={cn(
        'group-data-[disabled=true]:text-text-disabled peer-disabled:text-text-disabled flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none peer-disabled:cursor-not-allowed',
        // Base UI's Checkbox and Switch are spans, which `peer-disabled` never
        // matches: they mark a disabled state with `data-disabled`.
        'peer-data-disabled:text-text-disabled peer-data-disabled:cursor-not-allowed',
        className,
      )}
      data-slot="label"
      {...rest}
    />
  );
};
