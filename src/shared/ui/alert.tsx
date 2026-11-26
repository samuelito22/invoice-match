import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const alertVariants = tv({
  base: "grid gap-0.5 rounded-lg border-line px-2.5 py-2 text-start text-sm has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pe-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-2 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4 group/alert relative w-full",
  defaultVariants: {
    variant: 'default',
  },
  variants: {
    variant: {
      default: 'border-border-default bg-surface text-text-default',
      destructive:
        'border-border-danger bg-background-danger text-text-default *:[svg]:text-icon-danger',
      info: [
        'bg-background-information text-text-default',
        'border-border-information',
        '[&_svg]:text-icon-information',
        '[&_[data-slot=alert-action]_[data-variant=ghost]]:hover:bg-interaction-hovered',
      ],
      success: [
        'bg-background-success text-text-default',
        'border-border-success',
        '[&_svg]:text-icon-success',
        '[&_[data-slot=alert-action]_[data-variant=ghost]]:hover:bg-interaction-hovered',
      ],
      warning: [
        'bg-background-warning text-text-default',
        'border-border-warning',
        '[&_svg]:text-icon-warning',
        '[&_[data-slot=alert-action]_[data-variant=ghost]]:hover:bg-interaction-hovered',
      ],
    },
  },
});

interface AlertProps
  extends React.ComponentProps<'div'>, VariantProps<typeof alertVariants> {}

export const Alert = (props: AlertProps) => {
  const { variant, className, role = 'alert', ...rest } = props;

  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      data-variant={variant ?? 'default'}
      role={role}
      {...rest}
    />
  );
};

export const AlertTitle = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        '[&_a]:hover:text-text-default font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3',
        className,
      )}
      data-slot="alert-title"
      {...rest}
    />
  );
};

export const AlertDescription = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'text-text-subtle [&_a]:hover:text-text-default text-sm text-balance md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4',
        className,
      )}
      data-slot="alert-description"
      {...rest}
    />
  );
};

export const AlertAction = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn('absolute end-2 top-2', className)}
      data-slot="alert-action"
      {...rest}
    />
  );
};
