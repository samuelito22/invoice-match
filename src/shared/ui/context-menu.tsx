'use client';

import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu';
import { CheckIcon, ChevronRightIcon } from 'lucide-react';
import type React from 'react';

import { usePreviewPortal } from '@/shared/lib/preview-frame';
import { cn } from '@/shared/lib/utils';

export const ContextMenu = (props: ContextMenuPrimitive.Root.Props) => (
  <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
);

export const ContextMenuPortal = (props: ContextMenuPrimitive.Portal.Props) => (
  <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
);

export const ContextMenuTrigger = (
  props: ContextMenuPrimitive.Trigger.Props,
) => {
  const { className, ...rest } = props;

  return (
    <ContextMenuPrimitive.Trigger
      className={cn('select-none', className)}
      data-slot="context-menu-trigger"
      {...rest}
    />
  );
};

export const ContextMenuContent = (
  props: ContextMenuPrimitive.Popup.Props &
    Pick<
      ContextMenuPrimitive.Positioner.Props,
      'align' | 'alignOffset' | 'side' | 'sideOffset'
    >,
) => {
  const {
    className,
    align = 'start',
    alignOffset = 4,
    side = 'inline-end',
    sideOffset = 0,
    ...rest
  } = props;
  const boundary = usePreviewPortal() ?? undefined;

  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        className="isolate z-50 outline-none"
        collisionBoundary={boundary}
        collisionPadding={8}
        side={side}
        sideOffset={sideOffset}
      >
        <ContextMenuPrimitive.Popup
          className={cn(
            'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-border-default bg-surface-overlay text-text-default shadow-overlay data-[side=inline-start]:slide-in-from-end-2 data-[side=inline-end]:slide-in-from-start-2 z-50 max-h-(--available-height) max-w-[calc(100vw-2rem)] min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg p-1 ring-1 duration-100 outline-none',
            className,
          )}
          data-slot="context-menu-content"
          {...rest}
        />
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  );
};

export const ContextMenuGroup = (props: ContextMenuPrimitive.Group.Props) => (
  <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
);

export const ContextMenuGroupLabel = (
  props: ContextMenuPrimitive.GroupLabel.Props & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
  },
) => {
  const { className, inset, ...rest } = props;

  return (
    <ContextMenuPrimitive.GroupLabel
      className={cn(
        'text-text-subtle px-1.5 py-1 text-xs font-medium data-inset:ps-7',
        className,
      )}
      data-inset={inset}
      data-slot="context-menu-group-label"
      {...rest}
    />
  );
};

/** shadcn/ui's name for `ContextMenuGroupLabel`. */
export const ContextMenuLabel = (
  props: React.ComponentProps<typeof ContextMenuGroupLabel>,
) => <ContextMenuGroupLabel data-slot="context-menu-label" {...props} />;

export const ContextMenuItem = (
  props: ContextMenuPrimitive.Item.Props & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
    variant?: 'default' | 'destructive';
  },
) => {
  const { className, inset, variant = 'default', ...rest } = props;

  return (
    <ContextMenuPrimitive.Item
      className={cn(
        "focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default data-[variant=destructive]:text-text-danger data-[variant=destructive]:focus:bg-background-danger-subtler-hovered data-[variant=destructive]:hover:bg-background-danger-subtler-hovered data-[variant=destructive]:data-highlighted:bg-background-danger-subtler-hovered data-[variant=destructive]:active:bg-background-danger-subtler-pressed data-[variant=destructive]:focus:text-text-danger data-[variant=destructive]:*:[svg]:text-icon-danger focus:*:[svg]:text-text-default group/context-menu-item data-disabled:text-text-disabled relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-disabled:pointer-events-none data-inset:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-inset={inset}
      data-slot="context-menu-item"
      data-variant={variant}
      {...rest}
    />
  );
};

export const ContextMenuSub = (
  props: ContextMenuPrimitive.SubmenuRoot.Props,
) => (
  <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
);

export const ContextMenuSubTrigger = (
  props: ContextMenuPrimitive.SubmenuTrigger.Props & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
  },
) => {
  const { className, inset, children, ...rest } = props;

  return (
    <ContextMenuPrimitive.SubmenuTrigger
      className={cn(
        "focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default data-open:bg-background-selected data-open:text-text-selected data-open:hover:bg-background-selected-hovered data-open:active:bg-background-selected-pressed flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-inset:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-inset={inset}
      data-slot="context-menu-sub-trigger"
      {...rest}
    >
      {children}
      <ChevronRightIcon aria-hidden="true" className="ms-auto rtl:rotate-180" />
    </ContextMenuPrimitive.SubmenuTrigger>
  );
};

export const ContextMenuSubContent = (
  props: React.ComponentProps<typeof ContextMenuContent>,
) => (
  <ContextMenuContent
    className="shadow-overlay"
    data-slot="context-menu-sub-content"
    side="inline-end"
    {...props}
  />
);

export const ContextMenuCheckboxItem = (
  props: ContextMenuPrimitive.CheckboxItem.Props & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
  },
) => {
  const { className, children, checked, inset, ...rest } = props;

  return (
    <ContextMenuPrimitive.CheckboxItem
      checked={checked}
      className={cn(
        "focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default data-disabled:text-text-disabled relative flex cursor-default items-center gap-1.5 rounded-md py-1 ps-1.5 pe-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-inset:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-inset={inset}
      data-slot="context-menu-checkbox-item"
      {...rest}
    >
      <span className="pointer-events-none absolute end-2">
        <ContextMenuPrimitive.CheckboxItemIndicator>
          <CheckIcon aria-hidden="true" />
        </ContextMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
};

export const ContextMenuRadioGroup = (
  props: ContextMenuPrimitive.RadioGroup.Props,
) => (
  <ContextMenuPrimitive.RadioGroup
    data-slot="context-menu-radio-group"
    {...props}
  />
);

export const ContextMenuRadioItem = (
  props: ContextMenuPrimitive.RadioItem.Props & {
    /** Indents it to line up with items that have an icon or indicator. */
    inset?: boolean;
  },
) => {
  const { className, children, inset, ...rest } = props;

  return (
    <ContextMenuPrimitive.RadioItem
      className={cn(
        "focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default data-disabled:text-text-disabled relative flex cursor-default items-center gap-1.5 rounded-md py-1 ps-1.5 pe-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-inset:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-inset={inset}
      data-slot="context-menu-radio-item"
      {...rest}
    >
      <span className="pointer-events-none absolute end-2">
        <ContextMenuPrimitive.RadioItemIndicator>
          <CheckIcon aria-hidden="true" />
        </ContextMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
};

export const ContextMenuSeparator = (
  props: ContextMenuPrimitive.Separator.Props,
) => {
  const { className, ...rest } = props;

  return (
    <ContextMenuPrimitive.Separator
      className={cn('bg-border-default -mx-1 my-1 h-px', className)}
      data-slot="context-menu-separator"
      {...rest}
    />
  );
};

export const ContextMenuShortcut = (props: React.ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    <span
      className={cn(
        'text-text-subtle group-focus/context-menu-item:text-text-default ms-auto text-xs tracking-widest',
        className,
      )}
      data-slot="context-menu-shortcut"
      {...rest}
    />
  );
};
