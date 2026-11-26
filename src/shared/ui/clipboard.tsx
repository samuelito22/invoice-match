'use client';

import {
  Clipboard as ArkClipboard,
  useClipboard as useArkClipboard,
  useClipboardContext as useArkClipboardContext,
} from '@ark-ui/react/clipboard';
import { CheckIcon, ClipboardIcon } from 'lucide-react';
import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const useClipboard = useArkClipboard;
export const useClipboardContext = useArkClipboardContext;
export const ClipboardContext = ArkClipboard.Context;

const clipboardControlClassName = 'flex flex-wrap items-center gap-2';

interface ClipboardProps extends React.ComponentProps<
  typeof ArkClipboard.Root
> {
  /**
   * Class names on the root. `className` is applied to the baked control.
   */
  rootClassName?: string;
}

export const Clipboard = (props: ClipboardProps) => {
  const { rootClassName, className, children, ...rest } = props;

  return (
    <ArkClipboard.Root
      className={cn(rootClassName)}
      data-slot="clipboard"
      {...rest}
    >
      <ArkClipboard.Control
        className={cn(clipboardControlClassName, className)}
        data-slot="clipboard-control"
      >
        {children}
      </ArkClipboard.Control>
    </ArkClipboard.Root>
  );
};

export const ClipboardRootProvider = (
  props: React.ComponentProps<typeof ArkClipboard.RootProvider> & {
    /**
     * Class names on the root. `className` is applied to the baked control.
     */
    rootClassName?: string;
  },
) => {
  const { rootClassName, className, children, ...rest } = props;

  return (
    <ArkClipboard.RootProvider
      className={cn(rootClassName)}
      data-slot="clipboard"
      {...rest}
    >
      <ArkClipboard.Control
        className={cn(clipboardControlClassName, className)}
        data-slot="clipboard-control"
      >
        {children}
      </ArkClipboard.Control>
    </ArkClipboard.RootProvider>
  );
};

export const ClipboardLabel = (
  props: React.ComponentProps<typeof ArkClipboard.Label>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkClipboard.Label
      className={cn('w-full text-sm font-medium', className)}
      data-slot="clipboard-label"
      {...rest}
    />
  );
};

export const ClipboardTrigger = (
  props: React.ComponentProps<typeof ArkClipboard.Trigger>,
) => <ArkClipboard.Trigger data-slot="clipboard-trigger" {...props} />;

// The project's Input styling, on Ark's input: no Input file to install.
const clipboardInputClassName =
  'bg-background-input border-border-input hover:bg-background-input-hovered hover:border-border-input-hovered focus-visible:bg-background-input-pressed focus-visible:border-border-information focus-visible:ring-border-information/30 aria-invalid:border-border-danger disabled:bg-background-disabled disabled:border-border-disabled h-8 rounded-md border-line px-2.5 py-1 transition-colors file:h-6 file:text-sm file:font-medium focus-visible:ring-(length:--ds-border-width-focused) text-sm w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-text-default placeholder:text-text-subtlest disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-text-disabled disabled:bg-background-disabled disabled:border-border-disabled';

export const ClipboardInput = (
  props: React.ComponentProps<typeof ArkClipboard.Input>,
) => {
  const { asChild, className, ...rest } = props;

  return (
    <ArkClipboard.Input
      asChild={asChild}
      // With `asChild` the child brings its own look (an input group's
      // input): classes merged onto it aren't resolved against its own.
      className={cn(!asChild && clipboardInputClassName, className)}
      data-slot="clipboard-input"
      {...rest}
    />
  );
};

export const clipboardValueVariants = tv({
  base: [
    'inline-flex items-center',
    'px-3',
    'bg-background-input',
    'text-sm',
    'rounded-md border-line border-border-input',
  ],
  defaultVariants: {
    size: 'md',
  },
  variants: {
    // biome-ignore assist/source/useSortedKeys: Input-matching size scale
    size: {
      xs: 'h-6',
      sm: 'h-7',
      md: 'h-8',
      lg: 'h-9',
      xl: 'h-10',
    },
  },
});

interface ClipboardValueProps
  extends
    React.ComponentProps<typeof ArkClipboard.ValueText>,
    VariantProps<typeof clipboardValueVariants> {}

export const ClipboardValue = (props: ClipboardValueProps) => {
  const { size, className, ...rest } = props;

  return (
    <ArkClipboard.ValueText
      className={cn(clipboardValueVariants({ size }), className)}
      data-slot="clipboard-value"
      {...rest}
    />
  );
};

export const ClipboardIndicator = (
  props: React.ComponentProps<typeof ArkClipboard.Indicator>,
) => {
  const {
    copied = <CheckIcon aria-hidden="true" />,
    className,
    children,
    ...rest
  } = props;

  return (
    <ArkClipboard.Indicator
      className={cn('pointer-events-none', className)}
      copied={copied}
      data-slot="clipboard-indicator"
      {...rest}
    >
      {children ?? <ClipboardIcon aria-hidden="true" />}
    </ArkClipboard.Indicator>
  );
};
