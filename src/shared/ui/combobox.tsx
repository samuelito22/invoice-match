'use client';

import { Combobox as ComboboxPrimitive } from '@base-ui/react';
import { CheckIcon, ChevronDownIcon, XIcon } from 'lucide-react';
import React from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/shared/ui/input-group';

export const Combobox = ComboboxPrimitive.Root;

export const ComboboxValue = (props: ComboboxPrimitive.Value.Props) => (
  <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />
);

export const ComboboxTrigger = (props: ComboboxPrimitive.Trigger.Props) => {
  const { className, children, ...rest } = props;

  return (
    <ComboboxPrimitive.Trigger
      className={cn("[&_svg:not([class*='size-'])]:size-4", className)}
      data-slot="combobox-trigger"
      {...rest}
    >
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className="text-icon-subtle pointer-events-none size-4"
      />
    </ComboboxPrimitive.Trigger>
  );
};

export const ComboboxClear = (props: ComboboxPrimitive.Clear.Props) => {
  const { className, ...rest } = props;

  return (
    <ComboboxPrimitive.Clear
      aria-label="Clear"
      className={cn('', className)}
      data-slot="combobox-clear"
      render={<InputGroupButton size="icon-xs" variant="ghost" />}
      {...rest}
    >
      <XIcon aria-hidden="true" className="pointer-events-none" />
    </ComboboxPrimitive.Clear>
  );
};

export const ComboboxInput = (
  props: ComboboxPrimitive.Input.Props & {
    /** Shows the button that opens the list. */
    showTrigger?: boolean;
    /** Shows a button that clears the input. */
    showClear?: boolean;
  },
) => {
  const {
    className,
    children,
    disabled = false,
    showTrigger = true,
    showClear = false,
    ...rest
  } = props;

  return (
    <InputGroup className={cn('w-auto', className)}>
      <ComboboxPrimitive.Input
        render={<InputGroupInput disabled={disabled} />}
        {...rest}
      />
      <InputGroupAddon align="inline-end">
        {showTrigger ? (
          <InputGroupButton
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
            data-slot="input-group-button"
            disabled={disabled}
            render={<ComboboxTrigger />}
            size="icon-xs"
            variant="ghost"
          />
        ) : null}
        {showClear ? <ComboboxClear disabled={disabled} /> : null}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
};

export const ComboboxContent = (
  props: ComboboxPrimitive.Popup.Props &
    Pick<
      ComboboxPrimitive.Positioner.Props,
      'side' | 'align' | 'sideOffset' | 'alignOffset' | 'anchor'
    >,
) => {
  const {
    className,
    side = 'bottom',
    sideOffset = 6,
    align = 'start',
    alignOffset = 0,
    anchor,
    ...rest
  } = props;

  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
        side={side}
        sideOffset={sideOffset}
      >
        <ComboboxPrimitive.Popup
          className={cn(
            'bg-surface-overlay text-text-default data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-border-default *:data-[slot=input-group]:bg-background-input *:data-[slot=input-group]:border-border-input shadow-overlay data-[side=inline-start]:slide-in-from-end-2 data-[side=inline-end]:slide-in-from-start-2 group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-lg ring-1 duration-100 data-[chips=true]:min-w-(--anchor-width) *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:shadow-none',
            className,
          )}
          data-chips={!!anchor}
          data-slot="combobox-content"
          {...rest}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
};

export const ComboboxList = (props: ComboboxPrimitive.List.Props) => {
  const { className, ...rest } = props;

  return (
    <ComboboxPrimitive.List
      className={cn(
        'no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0',
        className,
      )}
      data-slot="combobox-list"
      {...rest}
    />
  );
};

export const ComboboxItem = (props: ComboboxPrimitive.Item.Props) => {
  const { className, children, ...rest } = props;

  return (
    <ComboboxPrimitive.Item
      className={cn(
        "data-highlighted:bg-background-neutral-subtle-hovered data-highlighted:text-text-default not-data-[variant=destructive]:data-highlighted:**:text-text-default data-disabled:text-text-disabled relative flex w-full cursor-default items-center gap-2 rounded-md py-1 ps-1.5 pe-8 text-sm outline-hidden select-none data-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="combobox-item"
      {...rest}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute end-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon aria-hidden="true" className="pointer-events-none" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
};

export const ComboboxGroup = (props: ComboboxPrimitive.Group.Props) => {
  const { className, ...rest } = props;

  return (
    <ComboboxPrimitive.Group
      className={cn('', className)}
      data-slot="combobox-group"
      {...rest}
    />
  );
};

export const ComboboxLabel = (props: ComboboxPrimitive.GroupLabel.Props) => {
  const { className, ...rest } = props;

  return (
    <ComboboxPrimitive.GroupLabel
      className={cn('text-text-subtle px-2 py-1.5 text-xs', className)}
      data-slot="combobox-label"
      {...rest}
    />
  );
};

export const ComboboxCollection = (
  props: ComboboxPrimitive.Collection.Props,
) => (
  <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
);

export const ComboboxEmpty = (props: ComboboxPrimitive.Empty.Props) => {
  const { className, ...rest } = props;

  return (
    <ComboboxPrimitive.Empty
      className={cn(
        'text-text-subtle hidden w-full justify-center py-2 text-center text-sm group-data-empty/combobox-content:flex',
        className,
      )}
      data-slot="combobox-empty"
      {...rest}
    />
  );
};

export const ComboboxSeparator = (props: ComboboxPrimitive.Separator.Props) => {
  const { className, ...rest } = props;

  return (
    <ComboboxPrimitive.Separator
      className={cn('bg-border-default -mx-1 my-1 h-px', className)}
      data-slot="combobox-separator"
      {...rest}
    />
  );
};

export const ComboboxChips = (
  props: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
    ComboboxPrimitive.Chips.Props,
) => {
  const { className, ...rest } = props;

  return (
    <ComboboxPrimitive.Chips
      className={cn(
        'bg-background-input border-border-input hover:bg-background-input-hovered hover:border-border-input-hovered focus-within:bg-background-input-pressed focus-within:border-border-information focus-within:ring-border-information/30 has-aria-invalid:border-border-danger border-line flex min-h-8 flex-wrap items-center gap-1 rounded-md bg-clip-padding px-2.5 py-1 text-sm transition-colors focus-within:ring-(length:--ds-border-width-focused) has-data-[slot=combobox-chip]:px-1',
        className,
      )}
      data-slot="combobox-chips"
      {...rest}
    />
  );
};

export const ComboboxChip = (
  props: ComboboxPrimitive.Chip.Props & {
    /** Shows a button that removes the chip. */
    showRemove?: boolean;
  },
) => {
  const { className, children, showRemove = true, ...rest } = props;

  return (
    <ComboboxPrimitive.Chip
      className={cn(
        'bg-surface-sunken text-text-default has-disabled:text-text-disabled flex h-[calc(--spacing(5.25))] w-fit items-center justify-center gap-1 rounded-sm px-1.5 text-xs font-medium whitespace-nowrap has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-data-[slot=combobox-chip-remove]:pe-0',
        className,
      )}
      data-slot="combobox-chip"
      {...rest}
    >
      {children}
      {showRemove ? (
        <ComboboxPrimitive.ChipRemove
          // Named for the chip when its text is plain; a richer chip names
          // its own remove through `showRemove={false}` and a button of yours.
          aria-label={
            typeof children === 'string' ? `Remove ${children}` : 'Remove'
          }
          className="-ms-1 opacity-50 hover:opacity-100"
          data-slot="combobox-chip-remove"
          render={<Button size="icon-xs" variant="ghost" />}
        >
          <XIcon aria-hidden="true" className="pointer-events-none" />
        </ComboboxPrimitive.ChipRemove>
      ) : null}
    </ComboboxPrimitive.Chip>
  );
};

export const ComboboxChipsInput = (props: ComboboxPrimitive.Input.Props) => {
  const { className, ...rest } = props;

  return (
    <ComboboxPrimitive.Input
      className={cn('min-w-16 flex-1 outline-none', className)}
      data-slot="combobox-chip-input"
      {...rest}
    />
  );
};

export const useComboboxAnchor = () =>
  React.useRef<HTMLDivElement | null>(null);
