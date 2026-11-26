'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const inputVariants = tv({
  base: 'bg-background-input border-border-input hover:bg-background-input-hovered hover:border-border-input-hovered focus-visible:bg-background-input-pressed focus-visible:border-border-information focus-visible:ring-border-information/30 aria-invalid:border-border-danger disabled:bg-background-disabled disabled:border-border-disabled rounded-md border-line px-2.5 py-1   transition-colors file:h-6 file:text-sm file:font-medium focus-visible:ring-(length:--ds-border-width-focused) text-sm w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-text-default placeholder:text-text-subtlest disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-text-disabled',
  defaultVariants: {
    pill: false,
    size: 'md',
  },
  variants: {
    pill: {
      true: 'rounded-full',
    },
    // Same heights and text sizes as Button, so a control and a button line up
    // in a row.
    size: {
      default: 'h-8',
      lg: 'h-9',
      md: 'h-8',
      sm: 'h-7 text-[0.8rem]',
      xl: 'h-10 text-base',
      xs: 'h-6 text-xs',
    },
  },
});

export interface InputProps
  extends
    Omit<InputPrimitive.Props, 'size'>,
    VariantProps<typeof inputVariants> {}

export const Input = (props: InputProps) => {
  const {
    className,
    type = 'text',
    size = 'md',
    pill = false,
    ...rest
  } = props;

  return (
    <InputPrimitive
      className={cn(inputVariants({ pill, size }), className)}
      data-pill={pill || undefined}
      data-size={size}
      data-slot="input"
      type={type}
      {...rest}
    />
  );
};
