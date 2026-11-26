'use client';

import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';

const inputGroupVariants = tv({
  base: '',
  defaultVariants: {
    pill: false,
    size: 'md',
  },
  variants: {
    pill: {
      true: 'rounded-full',
    },
    // Same heights as Button and Input.
    size: {
      default: 'h-8',
      lg: 'h-9',
      md: 'h-8',
      sm: 'h-7',
      xl: 'h-10',
      xs: 'h-6',
    },
  },
});

export const InputGroup = (
  props: React.ComponentProps<'div'> & VariantProps<typeof inputGroupVariants>,
) => {
  const { className, size = 'md', pill = false, ...rest } = props;

  return (
    // biome-ignore lint/a11y/useSemanticElements: a <fieldset> would add form semantics and its own border and padding around a single input.
    <div
      className={cn(
        'group/input-group border-border-input bg-background-input not-has-disabled:not-has-[[data-slot=input-group-control]:focus-visible]:hover:bg-background-input-hovered not-has-disabled:not-has-[[data-slot=input-group-control]:focus-visible]:hover:border-border-input-hovered has-[[data-slot=input-group-control]:focus-visible]:bg-background-input-pressed has-[[data-slot=input-group-control]:focus-visible]:border-border-information has-[[data-slot=input-group-control]:focus-visible]:ring-border-information/30 has-[[data-slot][aria-invalid=true]]:border-border-danger has-disabled:bg-background-disabled has-disabled:border-border-disabled border-line has-disabled:text-text-disabled relative flex w-full min-w-0 items-center rounded-md transition-colors outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-[[data-slot=input-group-control]:focus-visible]:ring-(length:--ds-border-width-focused) has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pe-1.5 has-[>[data-align=inline-start]]:[&>input]:ps-1.5',
        inputGroupVariants({ pill, size }),
        className,
      )}
      data-pill={pill || undefined}
      data-size={size}
      data-slot="input-group"
      role="group"
      {...rest}
    />
  );
};

const inputGroupAddonVariants = tv({
  base: "text-text-subtle h-auto gap-2 py-1.5 text-sm font-medium group-data-[disabled=true]/input-group:text-text-disabled [&>kbd]:rounded-xs [&>svg:not([class*='size-'])]:size-4 flex cursor-text select-none items-center justify-center",
  defaultVariants: {
    align: 'inline-start',
  },
  variants: {
    /**
     * Where it sits in the group: `inline-start` or `inline-end` beside the
     * input, `block-start` or `block-end` above or below it.
     */
    align: {
      'block-end':
        'px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2 order-last w-full justify-start',
      'block-start':
        'px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2 order-first w-full justify-start',
      'inline-end':
        'pe-2 has-[>button]:me-[-0.3rem] has-[>kbd]:me-[-0.15rem] order-last',
      'inline-start':
        'ps-2 has-[>button]:ms-[-0.3rem] has-[>kbd]:ms-[-0.15rem] order-first',
    },
  },
});

export interface InputGroupAddonProps
  extends
    React.ComponentProps<'div'>,
    VariantProps<typeof inputGroupAddonVariants> {}

export const InputGroupAddon = (props: InputGroupAddonProps) => {
  const { className, align = 'inline-start', ...rest } = props;

  return (
    // biome-ignore lint/a11y/noNoninteractiveElementInteractions: clicking the addon only forwards focus to the input, which the keyboard reaches directly.
    // biome-ignore lint/a11y/useKeyWithClickEvents: clicking the addon only forwards focus to the input, which the keyboard reaches directly.
    // biome-ignore lint/a11y/useSemanticElements: a <fieldset> would add form semantics and its own border and padding to an addon.
    <div
      className={cn(inputGroupAddonVariants({ align }), className)}
      data-align={align}
      data-slot="input-group-addon"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('button')) {
          return;
        }
        // The group's control, a textarea included; a plain input when the
        // control carries no slot.
        const group = event.currentTarget.parentElement;
        (
          group?.querySelector<HTMLElement>(
            '[data-slot=input-group-control]',
          ) ?? group?.querySelector('input')
        )?.focus();
      }}
      role="group"
      {...rest}
    />
  );
};

const inputGroupButtonVariants = tv({
  base: 'gap-2 text-sm flex items-center shadow-none',
  defaultVariants: {
    size: 'xs',
  },
  variants: {
    size: {
      'icon-sm': 'size-8 p-0 has-[>svg]:p-0',
      'icon-xs': 'size-6 rounded-sm p-0 has-[>svg]:p-0',
      sm: 'cn-input-group-button-size-sm',
      xs: "h-6 gap-1 rounded-sm px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
    },
  },
});

export interface InputGroupButtonProps
  extends
    Omit<React.ComponentProps<typeof Button>, 'size' | 'type'>,
    VariantProps<typeof inputGroupButtonVariants> {
  /** The button's type: `button` by default, so it never submits its form. */
  type?: 'button' | 'submit' | 'reset';
}

export const InputGroupButton = (props: InputGroupButtonProps) => {
  const {
    className,
    type = 'button',
    variant = 'ghost',
    size = 'xs',
    ...rest
  } = props;

  return (
    <Button
      className={cn(inputGroupButtonVariants({ size }), className)}
      data-size={size}
      data-slot="input-group-button"
      type={type}
      variant={variant}
      {...rest}
    />
  );
};

export const InputGroupText = (props: React.ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    <span
      className={cn(
        "text-text-subtle flex items-center gap-2 text-sm [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="input-group-text"
      {...rest}
    />
  );
};

export const InputGroupInput = (props: React.ComponentProps<typeof Input>) => {
  const { className, ...rest } = props;

  return (
    <Input
      className={cn(
        'h-full flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 disabled:bg-transparent in-data-[size=sm]:text-[0.8rem] in-data-[size=xl]:text-base in-data-[size=xs]:text-xs aria-invalid:ring-0',
        className,
      )}
      data-slot="input-group-control"
      {...rest}
    />
  );
};

export const InputGroupTextarea = (
  props: React.ComponentProps<typeof Textarea>,
) => {
  const { className, ...rest } = props;

  return (
    <Textarea
      className={cn(
        'flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0',
        className,
      )}
      data-slot="input-group-control"
      {...rest}
    />
  );
};
