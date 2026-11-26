'use client';

import { Command as CommandPrimitive } from 'cmdk';
import { CheckIcon, SearchIcon } from 'lucide-react';
import type React from 'react';

import { cn } from '@/shared/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { InputGroup, InputGroupAddon } from '@/shared/ui/input-group';

export const Command = (
  props: React.ComponentProps<typeof CommandPrimitive>,
) => {
  const { className, ...rest } = props;

  return (
    <CommandPrimitive
      className={cn(
        'bg-surface-overlay text-text-default flex size-full flex-col overflow-hidden rounded-xl! p-1',
        className,
      )}
      data-slot="command"
      {...rest}
    />
  );
};

export const CommandDialog = (
  props: Omit<React.ComponentProps<typeof Dialog>, 'children'> & {
    /** The dialog's title, for screen readers. */
    title?: string;
    /** The dialog's description, for screen readers. */
    description?: string;
    className?: string;
    /** Shows the close button in the corner. */
    showCloseButton?: boolean;
    children: React.ReactNode;
  },
) => {
  const {
    title = 'Command Palette',
    description = 'Search for a command to run...',
    children,
    className,
    showCloseButton = false,
    ...rest
  } = props;

  return (
    <Dialog {...rest}>
      <DialogContent
        bottomStickOnMobile={false}
        className={cn(
          'top-1/3 translate-y-0 overflow-hidden rounded-xl! p-0',
          className,
        )}
        showCloseButton={showCloseButton}
        size="lg"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
};

export const CommandInput = (
  props: React.ComponentProps<typeof CommandPrimitive.Input>,
) => {
  const { className, placeholder, ...rest } = props;

  return (
    <div className="w-full p-1 pb-0" data-slot="command-input-wrapper">
      <InputGroup className="bg-background-input border-border-input h-8! w-full rounded-lg! shadow-none! *:data-[slot=input-group-addon]:ps-2!">
        <CommandPrimitive.Input
          className={cn(
            'disabled:text-text-disabled w-full text-sm outline-hidden disabled:cursor-not-allowed',
            className,
          )}
          data-slot="command-input"
          placeholder={placeholder}
          {...rest}
          aria-label={rest['aria-label'] ?? placeholder ?? 'Search'}
        />
        <InputGroupAddon>
          <SearchIcon
            aria-hidden="true"
            className="size-4 shrink-0 opacity-50"
          />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};

export const CommandList = (
  props: React.ComponentProps<typeof CommandPrimitive.List>,
) => {
  const { className, ...rest } = props;

  return (
    <CommandPrimitive.List
      className={cn(
        'no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none',
        className,
      )}
      data-slot="command-list"
      {...rest}
    />
  );
};

export const CommandEmpty = (
  props: React.ComponentProps<typeof CommandPrimitive.Empty>,
) => {
  const { className, ...rest } = props;

  return (
    <CommandPrimitive.Empty
      className={cn('py-6 text-center text-sm', className)}
      data-slot="command-empty"
      {...rest}
    />
  );
};

export const CommandGroup = (
  props: React.ComponentProps<typeof CommandPrimitive.Group>,
) => {
  const { className, ...rest } = props;

  return (
    <CommandPrimitive.Group
      className={cn(
        'text-text-default **:[[cmdk-group-heading]]:text-text-subtle overflow-hidden p-1 **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium',
        className,
      )}
      data-slot="command-group"
      {...rest}
    />
  );
};

export const CommandSeparator = (
  props: React.ComponentProps<typeof CommandPrimitive.Separator>,
) => {
  const { className, ...rest } = props;

  return (
    <CommandPrimitive.Separator
      className={cn('bg-border-default -mx-1 h-px', className)}
      data-slot="command-separator"
      {...rest}
    />
  );
};

export const CommandItem = (
  props: React.ComponentProps<typeof CommandPrimitive.Item>,
) => {
  const { className, children, ...rest } = props;

  return (
    <CommandPrimitive.Item
      className={cn(
        "data-selected:bg-background-neutral-subtle-hovered data-selected:text-text-default active:bg-background-neutral-subtle-pressed data-selected:*:[svg]:text-icon-default group/command-item data-[disabled=true]:text-text-disabled relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="command-item"
      {...rest}
    >
      {children}
      <CheckIcon
        aria-hidden="true"
        className="ms-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100"
      />
    </CommandPrimitive.Item>
  );
};

export const CommandShortcut = (props: React.ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    <span
      className={cn(
        'text-text-subtle group-data-selected/command-item:text-text-default ms-auto text-xs tracking-widest',
        className,
      )}
      data-slot="command-shortcut"
      {...rest}
    />
  );
};
