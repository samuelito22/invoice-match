'use client';

import { Toggle as TogglePrimitive } from '@base-ui/react/toggle';
import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const toggleVariants = tv({
  base: "hover:text-text-default aria-pressed:bg-background-selected aria-pressed:text-text-selected focus-visible:border-border-focused focus-visible:ring-border-focused aria-invalid:border-border-danger data-[state=on]:bg-background-selected data-[state=on]:text-text-selected gap-1 rounded-md text-sm font-medium transition-all [&_svg:not([class*='size-'])]:size-4 group/toggle inline-flex items-center justify-center whitespace-nowrap outline-none hover:bg-background-neutral-subtle-hovered active:bg-background-neutral-subtle-pressed aria-pressed:hover:bg-background-selected-hovered aria-pressed:active:bg-background-selected-pressed data-[state=on]:hover:bg-background-selected-hovered data-[state=on]:active:bg-background-selected-pressed focus-visible:ring-(length:--ds-border-width-focused) disabled:pointer-events-none disabled:text-text-disabled [&_svg]:pointer-events-none [&_svg]:shrink-0",
  defaultVariants: {
    size: 'md',
    variant: 'default',
  },
  variants: {
    // biome-ignore assist/source/useSortedKeys: size scale sm → lg; md maps to official default
    size: {
      sm: "h-7 min-w-7 rounded-sm px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      md: 'h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2',
      /** shadcn/ui's name for `md`. */
      default:
        'h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2',
      lg: 'h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2',
    },
    variant: {
      default: 'bg-transparent',
      ghost: 'bg-transparent',
      outline: 'border-border-input border-line bg-transparent',
    },
  },
});

export interface ToggleProps
  extends TogglePrimitive.Props, VariantProps<typeof toggleVariants> {}

export const Toggle = (props: ToggleProps) => {
  const { variant = 'default', size = 'md', className, ...rest } = props;

  return (
    <TogglePrimitive
      className={cn(toggleVariants({ size, variant }), className)}
      data-slot="toggle"
      {...rest}
    />
  );
};

export const ToggleIndicator = (props: React.ComponentProps<'span'>) => {
  const { className, children, ...rest } = props;

  return (
    <span
      className={cn('flex items-center gap-2', className)}
      data-slot="toggle-indicator"
      {...rest}
    >
      {children}
    </span>
  );
};
