'use client';

import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { createPolymorphic } from '@/shared/lib/as-child';
import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

const ark = {
  span: createPolymorphic('span'),
};

export const statusVariants = tv({
  base: [
    'shrink-0 rounded-full',
    'flex items-center justify-center',
    'font-medium text-[10px]',
    'ring-2 ring-surface',
    // An icon is sized from the dot rather than the preset, so it also
    // follows a size class given to the dot.
    "[&_svg:not([class*='size-'])]:size-[80%] [&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  defaultVariants: {
    size: 'md',
    variant: 'default',
  },
  variants: {
    size: {
      lg: 'size-3',
      md: 'size-2.5',
      sm: 'size-2',
    },
    variant: {
      default: 'bg-background-neutral-bold text-text-inverse',
      destructive: 'bg-background-danger-bold text-text-inverse',
      info: 'bg-background-information-bold text-text-inverse',
      success: 'bg-background-success-bold text-text-inverse',
      warning: 'bg-background-warning-bold text-text-warning-inverse',
    },
  },
});

interface StatusProps
  extends
    React.ComponentProps<typeof ark.span>,
    VariantProps<typeof statusVariants> {}

export const Status = (props: StatusProps) => {
  const { variant, size = 'md', className, ...rest } = props;

  return (
    <ark.span
      aria-hidden="true"
      className={cn(statusVariants({ size, variant }), className)}
      data-size={size}
      data-slot="status-indicator"
      {...rest}
    />
  );
};
