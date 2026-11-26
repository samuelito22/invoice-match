'use client';

import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { Menubar as MenubarPrimitive } from '@base-ui/react/menubar';
import { CheckIcon } from 'lucide-react';
import type React from 'react';

import { cn } from '@/shared/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

export const Menubar = (props: MenubarPrimitive.Props) => {
  const { className, ...rest } = props;

  return (
    <MenubarPrimitive
      aria-label="Menu bar"
      className={cn(
        'border-line flex h-8 items-center gap-0.5 rounded-lg p-[3px]',
        className,
      )}
      data-slot="menubar"
      {...rest}
    />
  );
};

export const MenubarMenu = (
  props: React.ComponentProps<typeof DropdownMenu>,
) => <DropdownMenu data-slot="menubar-menu" {...props} />;

export const MenubarGroup = (
  props: React.ComponentProps<typeof DropdownMenuGroup>,
) => <DropdownMenuGroup data-slot="menubar-group" {...props} />;

export const MenubarPortal = (
  props: React.ComponentProps<typeof DropdownMenuPortal>,
) => <DropdownMenuPortal data-slot="menubar-portal" {...props} />;

export const MenubarTrigger = (
  props: React.ComponentProps<typeof DropdownMenuTrigger>,
) => {
  const { className, ...rest } = props;

  return (
    <DropdownMenuTrigger
      className={cn(
        'hover:bg-background-neutral-subtle-hovered active:bg-background-neutral-subtle-pressed aria-expanded:bg-background-selected aria-expanded:hover:bg-background-selected-hovered aria-expanded:active:bg-background-selected-pressed flex items-center rounded-sm px-1.5 py-[2px] text-sm font-medium outline-hidden select-none',
        className,
      )}
      data-slot="menubar-trigger"
      {...rest}
    />
  );
};

export const MenubarContent = (
  props: React.ComponentProps<typeof DropdownMenuContent>,
) => {
  const {
    className,
    align = 'start',
    alignOffset = -4,
    sideOffset = 8,
    ...rest
  } = props;

  return (
    <DropdownMenuContent
      align={align}
      alignOffset={alignOffset}
      className={cn(
        'bg-surface-overlay text-text-default data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-border-default shadow-overlay data-[side=inline-start]:slide-in-from-end-2 data-[side=inline-end]:slide-in-from-start-2 min-w-36 rounded-lg p-1 ring-1 duration-100',
        className,
      )}
      data-slot="menubar-content"
      sideOffset={sideOffset}
      {...rest}
    />
  );
};

export const MenubarItem = (
  props: React.ComponentProps<typeof DropdownMenuItem>,
) => {
  const { className, inset, variant = 'default', ...rest } = props;

  return (
    <DropdownMenuItem
      className={cn(
        "focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default data-[variant=destructive]:text-text-danger data-[variant=destructive]:focus:bg-background-danger-subtler-hovered data-[variant=destructive]:hover:bg-background-danger-subtler-hovered data-[variant=destructive]:data-highlighted:bg-background-danger-subtler-hovered data-[variant=destructive]:active:bg-background-danger-subtler-pressed data-[variant=destructive]:focus:text-text-danger data-[variant=destructive]:*:[svg]:text-icon-danger! not-data-[variant=destructive]:focus:**:text-text-default not-data-[variant=destructive]:hover:**:text-text-default not-data-[variant=destructive]:data-highlighted:**:text-text-default data-disabled:text-text-disabled group/menubar-item gap-1.5 rounded-md px-1.5 py-1 text-sm data-inset:ps-7 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-inset={inset}
      data-slot="menubar-item"
      data-variant={variant}
      inset={inset}
      variant={variant}
      {...rest}
    />
  );
};

export const MenubarCheckboxItem = (
  props: MenuPrimitive.CheckboxItem.Props & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
  },
) => {
  const { className, children, checked, inset, ...rest } = props;

  return (
    <MenuPrimitive.CheckboxItem
      checked={checked}
      className={cn(
        'focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default focus:**:text-text-default data-disabled:text-text-disabled relative flex cursor-default items-center gap-1.5 rounded-md py-1 ps-7 pe-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-inset:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0',
        className,
      )}
      data-inset={inset}
      data-slot="menubar-checkbox-item"
      {...rest}
    >
      <span className="pointer-events-none absolute start-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4">
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon aria-hidden="true" />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
};

export const MenubarRadioGroup = (
  props: React.ComponentProps<typeof DropdownMenuRadioGroup>,
) => <DropdownMenuRadioGroup data-slot="menubar-radio-group" {...props} />;

export const MenubarRadioItem = (
  props: MenuPrimitive.RadioItem.Props & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
  },
) => {
  const { className, children, inset, ...rest } = props;

  return (
    <MenuPrimitive.RadioItem
      className={cn(
        "focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default focus:**:text-text-default data-disabled:text-text-disabled relative flex cursor-default items-center gap-1.5 rounded-md py-1 ps-7 pe-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-inset:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-inset={inset}
      data-slot="menubar-radio-item"
      {...rest}
    >
      <span className="pointer-events-none absolute start-1.5 flex size-4 items-center justify-center [&_svg:not([class*='size-'])]:size-4">
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon aria-hidden="true" />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
};

export const MenubarLabel = (
  props: React.ComponentProps<typeof DropdownMenuLabel> & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
  },
) => {
  const { className, inset, ...rest } = props;

  return (
    <DropdownMenuLabel
      className={cn(
        'px-1.5 py-1 text-sm font-medium data-inset:ps-7',
        className,
      )}
      data-inset={inset}
      data-slot="menubar-label"
      inset={inset}
      {...rest}
    />
  );
};

export const MenubarSeparator = (
  props: React.ComponentProps<typeof DropdownMenuSeparator>,
) => {
  const { className, ...rest } = props;

  return (
    <DropdownMenuSeparator
      className={cn('bg-border-default -mx-1 my-1 h-px', className)}
      data-slot="menubar-separator"
      {...rest}
    />
  );
};

export const MenubarShortcut = (
  props: React.ComponentProps<typeof DropdownMenuShortcut>,
) => {
  const { className, ...rest } = props;

  return (
    <DropdownMenuShortcut
      className={cn(
        'text-text-subtle group-focus/menubar-item:text-text-default ms-auto text-xs tracking-widest',
        className,
      )}
      data-slot="menubar-shortcut"
      {...rest}
    />
  );
};

export const MenubarSub = (
  props: React.ComponentProps<typeof DropdownMenuSub>,
) => <DropdownMenuSub data-slot="menubar-sub" {...props} />;

export const MenubarSubTrigger = (
  props: React.ComponentProps<typeof DropdownMenuSubTrigger> & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
  },
) => {
  const { className, inset, ...rest } = props;

  return (
    <DropdownMenuSubTrigger
      className={cn(
        "focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default data-open:bg-background-selected data-open:text-text-selected data-open:hover:bg-background-selected-hovered data-open:active:bg-background-selected-pressed gap-1.5 rounded-md px-1.5 py-1 text-sm data-inset:ps-7 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-inset={inset}
      data-slot="menubar-sub-trigger"
      inset={inset}
      {...rest}
    />
  );
};

export const MenubarSubContent = (
  props: React.ComponentProps<typeof DropdownMenuSubContent>,
) => {
  const { className, ...rest } = props;

  return (
    <DropdownMenuSubContent
      className={cn(
        'bg-surface-overlay text-text-default data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-border-default shadow-overlay min-w-32 rounded-lg p-1 ring-1 duration-100',
        className,
      )}
      data-slot="menubar-sub-content"
      {...rest}
    />
  );
};
