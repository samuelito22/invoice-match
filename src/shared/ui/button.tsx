import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { isValidElement } from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';
import { Spinner } from '@/shared/ui/spinner';

export const buttonVariants = tv({
  base: [
    "focus-visible:border-border-focused focus-visible:ring-border-focused aria-invalid:border-border-danger rounded-md border-line border-transparent bg-clip-padding text-sm font-medium focus-visible:ring-(length:--ds-border-width-focused) [&_svg:not([class*='size-'])]:size-4 group/button relative inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap outline-none transition-transform disabled:pointer-events-none disabled:text-text-disabled [&_svg]:pointer-events-none [&_svg]:shrink-0",
    'data-disabled:pointer-events-none data-disabled:text-text-disabled',
    'aria-disabled:pointer-events-none aria-disabled:text-text-disabled',
    'data-[state=loading]:pointer-events-none',
  ],
  defaultVariants: {
    clickEffect: false,
    pill: false,
    size: 'md',
    variant: 'default',
  },
  variants: {
    clickEffect: {
      true: 'active:not-aria-[haspopup]:translate-y-px active:not-aria-[haspopup]:scale-[0.98]',
    },
    pill: {
      true: 'rounded-full',
    },
    size: {
      /** shadcn/ui's name for `md`. */
      default:
        'h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2',
      /** shadcn/ui's name for `icon-md`. */
      icon: 'size-8',
      'icon-lg': 'size-9',
      'icon-md': 'size-8',
      'icon-sm': 'size-7 rounded-sm in-data-[slot=button-group]:rounded-md',
      'icon-xl': "size-10 [&_svg:not([class*='size-'])]:size-5",
      'icon-xs':
        "size-6 rounded-sm in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
      /** Flows inside a line of text, as a link in a sentence. */
      inline: 'inline h-auto border-0 p-0',
      lg: 'h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2',
      md: 'h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2',
      sm: "h-7 gap-1 rounded-sm px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5",
      xl: 'gap-1.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2 h-10 px-4 text-base',
      xs: "h-6 gap-1 rounded-sm px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3",
    },
    variant: {
      default:
        'bg-background-brand-bold text-text-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed aria-pressed:bg-background-brand-boldest aria-pressed:hover:bg-background-brand-boldest-hovered aria-pressed:active:bg-background-brand-boldest-pressed disabled:bg-background-disabled',
      destructive:
        'bg-background-danger-bold text-text-inverse hover:bg-background-danger-bold-hovered active:bg-background-danger-bold-pressed aria-pressed:bg-background-danger-bold-pressed disabled:bg-background-disabled',
      ghost:
        'hover:bg-background-neutral-subtle-hovered active:bg-background-neutral-subtle-pressed aria-expanded:bg-background-selected aria-expanded:text-text-selected aria-pressed:bg-background-selected aria-pressed:text-text-selected aria-pressed:hover:bg-background-selected-hovered aria-pressed:active:bg-background-selected-pressed aria-expanded:hover:bg-background-selected-hovered aria-expanded:active:bg-background-selected-pressed',
      link: 'text-link-default underline active:text-link-pressed',
      outline:
        'border-border-default bg-surface text-text-default hover:bg-background-neutral-subtle-hovered active:bg-background-neutral-subtle-pressed aria-expanded:bg-background-selected aria-expanded:text-text-selected aria-pressed:bg-background-selected aria-pressed:text-text-selected aria-pressed:hover:bg-background-selected-hovered aria-pressed:active:bg-background-selected-pressed aria-expanded:hover:bg-background-selected-hovered aria-expanded:active:bg-background-selected-pressed aria-pressed:border-border-selected disabled:border-border-disabled disabled:bg-background-disabled',
      secondary:
        'bg-background-neutral text-text-default hover:bg-background-neutral-hovered active:bg-background-neutral-pressed aria-expanded:bg-background-selected aria-expanded:text-text-selected aria-pressed:bg-background-selected aria-pressed:text-text-selected aria-pressed:hover:bg-background-selected-hovered aria-pressed:active:bg-background-selected-pressed aria-expanded:hover:bg-background-selected-hovered aria-expanded:active:bg-background-selected-pressed aria-pressed:border-border-selected disabled:bg-background-disabled',
    },
  },
  compoundVariants: [{ pill: true, class: 'rounded-full' }],
});

export interface ButtonProps
  extends ButtonPrimitive.Props, VariantProps<typeof buttonVariants> {
  /**
   * Apply a click effect to the button
   *
   * @default false
   */
  clickEffect?: boolean;
  /**
   * Show a loading indicator
   *
   * @default false
   */
  isLoading?: boolean;
}

export const Button = (props: ButtonProps) => {
  const {
    variant = 'default',
    size = 'md',
    clickEffect = false,
    pill = false,
    isLoading = false,
    type = 'button',
    disabled = false,
    className,
    children,
    ...rest
  } = props;
  // Rendered as a link (`render={<a href="…" />}`, `nativeButton={false}`),
  // it stays a link: Base UI gives a non-native button `role="button"`, and
  // `type` is a native button's.
  const link =
    isValidElement<{ href?: string }>(rest.render) &&
    rest.render.props.href !== undefined;

  return (
    <ButtonPrimitive
      className={cn(
        buttonVariants({ clickEffect, pill, size, variant }),
        className,
      )}
      data-pill={pill || undefined}
      data-size={size}
      data-slot="button"
      data-state={isLoading ? 'loading' : 'idle'}
      data-variant={variant}
      disabled={disabled || isLoading}
      type={rest.nativeButton === false ? undefined : type}
      {...rest}
      {...(link ? { role: rest.role } : null)}
      aria-busy={isLoading || undefined}
    >
      {isLoading ? (
        <>
          <span aria-hidden className="invisible">
            {children}
          </span>
          <span className="sr-only">{children}</span>
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner aria-hidden />
          </span>
        </>
      ) : (
        children
      )}
    </ButtonPrimitive>
  );
};
