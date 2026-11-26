import type React from 'react';

import { cn } from '@/shared/lib/utils';

export const Kbd = (props: React.ComponentProps<'kbd'>) => {
  const { className, ...rest } = props;

  return (
    <kbd
      className={cn(
        "bg-surface-sunken text-text-default in-data-[slot=tooltip-content]:bg-surface/20 in-data-[slot=tooltip-content]:text-text-inverse pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-xs px-1 font-sans text-xs font-medium select-none [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      data-slot="kbd"
      {...rest}
    />
  );
};

export const KbdGroup = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  // A chord keeps the order it's pressed in on a right-to-left page, as a
  // Keyboard Table row does; pass `dir` to change that.
  return (
    <kbd
      className={cn('inline-flex items-center gap-1', className)}
      data-slot="kbd-group"
      dir="ltr"
      {...rest}
    />
  );
};
