import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const Empty = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'flex w-full max-w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded-xl border-dashed p-6 text-center text-balance',
        className,
      )}
      data-slot="empty"
      {...rest}
    />
  );
};

export const EmptyHeader = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn('flex max-w-sm flex-col items-center gap-2', className)}
      data-slot="empty-header"
      {...rest}
    />
  );
};

const emptyMediaVariants = tv({
  base: 'mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
  defaultVariants: {
    variant: 'default',
  },
  variants: {
    variant: {
      default: 'bg-transparent',
      icon: "bg-surface-sunken text-text-default flex size-8 shrink-0 items-center justify-center rounded-lg [&_svg:not([class*='size-'])]:size-4",
    },
  },
});

export const EmptyMedia = (
  props: React.ComponentProps<'div'> & VariantProps<typeof emptyMediaVariants>,
) => {
  const { className, variant = 'default', ...rest } = props;

  return (
    <div
      className={cn(emptyMediaVariants({ variant }), className)}
      data-slot="empty-icon"
      data-variant={variant}
      {...rest}
    />
  );
};

export const EmptyTitle = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'font-heading text-sm font-medium tracking-tight',
        className,
      )}
      data-slot="empty-title"
      {...rest}
    />
  );
};

export const EmptyDescription = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'text-text-subtle [&>a:hover]:text-link-default text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4',
        className,
      )}
      data-slot="empty-description"
      {...rest}
    />
  );
};

export const EmptyContent = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance',
        className,
      )}
      data-slot="empty-content"
      {...rest}
    />
  );
};
