'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const badgeVariants = tv({
  base: 'h-5 gap-1 rounded-full border-line border-transparent px-2 py-0.5 text-xs font-medium transition-all has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&>svg]:size-3! group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden whitespace-nowrap focus-visible:border-border-focused focus-visible:ring-(length:--ds-border-width-focused) focus-visible:ring-border-focused aria-invalid:border-border-danger [&>svg]:pointer-events-none',
  defaultVariants: {
    variant: 'default',
  },
  variants: {
    pill: {
      true: 'rounded-full',
    },
    size: {
      lg: 'h-6.5 min-w-6.5 px-2 text-sm',
      md: '',
      sm: 'h-5 min-w-5 px-1',
    },
    variant: {
      default:
        'bg-background-brand-bold text-text-inverse [a]:hover:bg-background-brand-bold-hovered [a]:active:bg-background-brand-bold-pressed',
      destructive:
        'bg-background-danger-subtler text-text-danger-bolder [a]:hover:bg-background-danger-subtler-hovered [a]:active:bg-background-danger-subtler-pressed',
      ghost:
        'hover:bg-background-neutral-subtle-hovered active:bg-background-neutral-subtle-pressed hover:text-text-subtle',
      info: 'bg-background-information-subtler text-text-information-bolder [a]:hover:bg-background-information-subtler-hovered [a]:active:bg-background-information-subtler-pressed',
      link: 'text-link-default underline-offset-4 hover:underline',
      outline:
        'border-border-default text-text-default [a]:hover:bg-background-neutral-subtle-hovered [a]:active:bg-background-neutral-subtle-pressed [a]:hover:text-text-subtle',
      secondary:
        'bg-background-neutral text-text-default [a]:hover:bg-background-neutral-hovered [a]:active:bg-background-neutral-pressed',
      success:
        'bg-background-success-subtler text-text-success-bolder [a]:hover:bg-background-success-subtler-hovered [a]:active:bg-background-success-subtler-pressed',
      warning:
        'bg-background-warning-subtler text-text-warning-bolder [a]:hover:bg-background-warning-subtler-hovered [a]:active:bg-background-warning-subtler-pressed',
    },
  },
});

export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];

export interface BadgeProps
  extends
    useRender.ComponentProps<'span'>,
    VariantProps<typeof badgeVariants> {}

export const Badge = (props: BadgeProps) => {
  const { className, variant = 'default', size, pill, render, ...rest } = props;

  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(badgeVariants({ pill, size, variant }), className),
      },
      rest,
    ),
    render,
    state: {
      slot: 'badge',
      variant,
    },
  });
};
