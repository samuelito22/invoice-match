'use client';

import { Select as SelectPrimitive } from '@base-ui/react/select';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import type React from 'react';

import { cn } from '@/shared/lib/utils';

export const Select = SelectPrimitive.Root;

export const SelectGroup = (props: SelectPrimitive.Group.Props) => {
  const { className, ...rest } = props;

  return (
    <SelectPrimitive.Group
      className={cn('scroll-my-1 p-1', className)}
      data-slot="select-group"
      {...rest}
    />
  );
};

export const SelectValue = (props: SelectPrimitive.Value.Props) => {
  const { className, ...rest } = props;

  return (
    <SelectPrimitive.Value
      className={cn('flex flex-1 text-start', className)}
      data-slot="select-value"
      {...rest}
    />
  );
};

export const SelectTrigger = (
  props: SelectPrimitive.Trigger.Props & {
    size?: 'sm' | 'default';
  },
) => {
  const { className, size = 'default', children, ...rest } = props;

  return (
    <SelectPrimitive.Trigger
      className={cn(
        "border-border-input data-placeholder:text-text-subtlest bg-background-input hover:bg-background-input-hovered hover:border-border-input-hovered focus-visible:bg-background-input-pressed focus-visible:border-border-information focus-visible:ring-border-information/30 aria-invalid:border-border-danger border-line disabled:text-text-disabled disabled:bg-background-disabled disabled:border-border-disabled flex w-fit items-center justify-between gap-1.5 rounded-md py-2 ps-2.5 pe-2 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-(length:--ds-border-width-focused) disabled:cursor-not-allowed data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-sm *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-size={size}
      data-slot="select-trigger"
      {...rest}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            aria-hidden="true"
            className="text-icon-subtle pointer-events-none size-4"
          />
        }
      />
    </SelectPrimitive.Trigger>
  );
};

export const SelectContent = (
  props: SelectPrimitive.Popup.Props &
    Pick<
      SelectPrimitive.Positioner.Props,
      'align' | 'alignOffset' | 'side' | 'sideOffset' | 'alignItemWithTrigger'
    >,
) => {
  const {
    className,
    children,
    side = 'bottom',
    sideOffset = 4,
    align = 'center',
    alignOffset = 0,
    alignItemWithTrigger = true,
    ...rest
  } = props;

  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        align={align}
        alignItemWithTrigger={alignItemWithTrigger}
        alignOffset={alignOffset}
        className="isolate z-50"
        side={side}
        sideOffset={sideOffset}
      >
        <SelectPrimitive.Popup
          className={cn(
            'bg-surface-overlay text-text-default data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-border-default shadow-overlay data-[side=inline-start]:slide-in-from-end-2 data-[side=inline-end]:slide-in-from-start-2 relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg ring-1 duration-100 data-[align-trigger=true]:animate-none',
            className,
          )}
          data-align-trigger={alignItemWithTrigger}
          data-slot="select-content"
          {...rest}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
};

export const SelectLabel = (props: SelectPrimitive.GroupLabel.Props) => {
  const { className, ...rest } = props;

  return (
    <SelectPrimitive.GroupLabel
      className={cn('text-text-subtle px-1.5 py-1 text-xs', className)}
      data-slot="select-label"
      {...rest}
    />
  );
};

export const SelectItem = (props: SelectPrimitive.Item.Props) => {
  const { className, children, ...rest } = props;

  return (
    <SelectPrimitive.Item
      className={cn(
        "focus:bg-background-neutral-subtle-hovered focus:text-text-default hover:bg-background-neutral-subtle-hovered hover:text-text-default active:bg-background-neutral-subtle-pressed data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default not-data-[variant=destructive]:focus:**:text-text-default not-data-[variant=destructive]:hover:**:text-text-default not-data-[variant=destructive]:data-highlighted:**:text-text-default data-disabled:text-text-disabled relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 ps-1.5 pe-8 text-sm outline-hidden select-none data-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className,
      )}
      data-slot="select-item"
      {...rest}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute end-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon aria-hidden="true" className="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
};

export const SelectSeparator = (props: SelectPrimitive.Separator.Props) => {
  const { className, ...rest } = props;

  return (
    <SelectPrimitive.Separator
      className={cn(
        'bg-border-default pointer-events-none -mx-1 my-1 h-px',
        className,
      )}
      data-slot="select-separator"
      {...rest}
    />
  );
};

export const SelectScrollUpButton = (
  props: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>,
) => {
  const { className, ...rest } = props;

  return (
    <SelectPrimitive.ScrollUpArrow
      className={cn(
        "bg-surface-overlay top-0 z-10 flex w-full cursor-default items-center justify-center py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="select-scroll-up-button"
      {...rest}
    >
      <ChevronUpIcon aria-hidden="true" />
    </SelectPrimitive.ScrollUpArrow>
  );
};

export const SelectScrollDownButton = (
  props: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>,
) => {
  const { className, ...rest } = props;

  return (
    <SelectPrimitive.ScrollDownArrow
      className={cn(
        "bg-surface-overlay bottom-0 z-10 flex w-full cursor-default items-center justify-center py-1 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="select-scroll-down-button"
      {...rest}
    >
      <ChevronDownIcon aria-hidden="true" />
    </SelectPrimitive.ScrollDownArrow>
  );
};
