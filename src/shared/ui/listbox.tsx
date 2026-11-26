'use client';

import { ark } from '@ark-ui/react/factory';
import {
  Listbox as ArkListbox,
  useListboxContext,
} from '@ark-ui/react/listbox';
import { CheckIcon } from 'lucide-react';
import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const useListbox = useListboxContext;

export const Listbox: ArkListbox.RootComponent = (props) => {
  const { className, ...rest } = props;

  return (
    <ArkListbox.Root
      className={cn(
        'w-full',
        'flex flex-col gap-1.5',
        'text-text-default',
        className,
      )}
      data-slot="listbox"
      {...rest}
    />
  );
};

export const ListboxLabel = (
  props: React.ComponentProps<typeof ArkListbox.Label>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkListbox.Label
      className={cn('text-sm font-medium', className)}
      data-slot="listbox-label"
      {...rest}
    />
  );
};

export const ListboxContent = (
  props: React.ComponentProps<typeof ArkListbox.Content>,
) => {
  const {
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    className,
    ...rest
  } = props;

  return (
    <ArkListbox.Content
      aria-label={ariaLabel}
      // zag points the list at its Label part (`ListboxLabel`). When
      // `aria-label` names the list instead, drop that reference to a label
      // that isn't there: zag keeps its own value over an `undefined` prop,
      // not over `null`, which the markup leaves out.
      aria-labelledby={
        ariaLabelledBy ?? (ariaLabel ? (null as unknown as string) : undefined)
      }
      className={cn(
        'w-full',
        'flex flex-col gap-1',
        'outline-hidden',
        'overflow-hidden',
        'data-[orientation=horizontal]:max-h-none data-[orientation=horizontal]:flex-row',
        className,
      )}
      data-slot="listbox-content"
      {...rest}
    />
  );
};

const listboxItemVariants = tv({
  base: [
    'group/listbox-item',
    'relative',
    'flex items-center gap-2',
    'px-2.5 py-2',
    'rounded-xl',
    'select-none text-sm',
    'cursor-pointer',
    'outline-hidden',
    'data-disabled:pointer-events-none data-disabled:text-text-disabled',
    "[&_svg:not([class*='size-'])]:size-3.5 [&_svg:not([class*='text-'])]:text-icon-subtle [&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  defaultVariants: {
    variant: 'default',
  },
  variants: {
    variant: {
      default: [
        'text-text-default',
        'data-[state=checked]:bg-background-selected data-[state=checked]:text-text-selected',
        'hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed',
        'data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default',
        'data-[state=checked]:hover:bg-background-selected-hovered data-[state=checked]:data-highlighted:bg-background-selected-hovered data-[state=checked]:active:bg-background-selected-pressed',
      ],
      destructive: [
        'text-text-danger',
        'hover:bg-background-danger-subtler-hovered active:bg-background-danger-subtler-pressed',
        'data-highlighted:bg-background-danger-subtler-hovered',
        '**:[svg]:text-icon-danger!',
      ],
    },
  },
});

interface ListboxItemProps
  extends
    React.ComponentProps<typeof ArkListbox.Item>,
    VariantProps<typeof listboxItemVariants> {}

export const ListboxItem = (props: ListboxItemProps) => {
  const { variant = 'default', className, ...rest } = props;

  return (
    <ArkListbox.Item
      className={cn(listboxItemVariants({ variant }), className)}
      data-slot="listbox-item"
      data-variant={variant}
      {...rest}
    />
  );
};

export const ListboxItemText = (
  props: React.ComponentProps<typeof ArkListbox.ItemText>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkListbox.ItemText
      className={cn(
        'min-w-0',
        'flex-1',
        'text-ellipsis whitespace-nowrap',
        'overflow-hidden',
        className,
      )}
      data-slot="listbox-item-text"
      {...rest}
    />
  );
};

interface ListboxItemGroupProps extends React.ComponentProps<
  typeof ArkListbox.ItemGroup
> {
  /**
   * The heading of the listbox item group.
   */
  heading?: string;
}

export const ListboxItemGroup = (props: ListboxItemGroupProps) => {
  const { heading, className, children, ...rest } = props;

  return (
    <ArkListbox.ItemGroup
      className={cn('flex flex-col gap-1', className)}
      data-slot="listbox-item-group"
      {...rest}
    >
      {!!heading && <ListboxItemGroupLabel>{heading}</ListboxItemGroupLabel>}
      {children}
    </ArkListbox.ItemGroup>
  );
};

export const ListboxItemGroupLabel = (
  props: React.ComponentProps<typeof ArkListbox.ItemGroupLabel>,
) => {
  const { className, ...rest } = props;
  return (
    <ArkListbox.ItemGroupLabel
      className={cn(
        'px-2.5 py-2',
        'text-text-subtle font-medium',
        'pointer-events-none',
        className,
      )}
      data-slot="listbox-item-group-label"
      {...rest}
    />
  );
};

export const ListboxValueText = (
  props: React.ComponentProps<typeof ArkListbox.ValueText>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkListbox.ValueText
      className={cn('font-normal', className)}
      data-slot="listbox-value-text"
      {...rest}
    />
  );
};

export const ListboxItemIndicator = (
  props: React.ComponentProps<typeof ArkListbox.ItemIndicator>,
) => {
  const { className, children, ...rest } = props;

  return (
    <ArkListbox.ItemIndicator
      className={cn(
        'flex shrink-0 items-center justify-center',
        '[&_svg]:text-icon-brand!',
        'zoom-in-95 fade-in-0 animate-in',
        'motion-reduce:animate-none!',
        className,
      )}
      data-slot="listbox-item-indicator"
      {...rest}
    >
      {children ?? <CheckIcon />}
    </ArkListbox.ItemIndicator>
  );
};

export const ListboxEmpty = (
  props: React.ComponentProps<typeof ArkListbox.Empty>,
) => {
  const { className, ...rest } = props;

  return (
    <ArkListbox.Empty
      className={cn(
        'px-2 py-1.5',
        'text-text-subtle text-center text-sm',
        className,
      )}
      data-slot="listbox-empty"
      {...rest}
    />
  );
};

// The menu's shortcut styling, without the menu to install.
export const ListboxShortcut = (
  props: React.ComponentProps<typeof ark.span>,
) => {
  const { className, ...rest } = props;

  return (
    <ark.span
      className={cn(
        'text-text-subtle group-focus/dropdown-menu-item:text-text-default group-hover/dropdown-menu-item:text-text-default group-data-highlighted/dropdown-menu-item:text-text-default ms-auto text-xs tracking-widest',
        className,
      )}
      data-slot="listbox-shortcut"
      {...rest}
    />
  );
};
