'use client';

import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

const tabsRootClassName = cn('gap-2 group/tabs flex data-horizontal:flex-col');

export const Tabs = (props: TabsPrimitive.Root.Props) => {
  const { className, orientation = 'horizontal', ...rest } = props;

  return (
    <TabsPrimitive.Root
      className={cn(tabsRootClassName, className)}
      data-orientation={orientation}
      data-slot="tabs"
      orientation={orientation}
      {...rest}
    />
  );
};

export const tabsListVariants = tv({
  base: 'rounded-lg p-[3px] group-data-horizontal/tabs:h-8 data-[variant=line]:rounded-none group/tabs-list inline-flex w-fit items-center justify-center text-text-subtle group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col',
  defaultVariants: {
    variant: 'default',
  },
  variants: {
    variant: {
      default: 'cn-tabs-list-variant-default bg-surface-sunken',
      line: 'cn-tabs-list-variant-line gap-1 bg-transparent',
    },
  },
});

export const TabsList = (
  props: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>,
) => {
  // Focusing a tab selects it, as on the other bases (Base UI defaults to
  // manual activation: arrows only move focus, Enter or Space selects).
  const {
    activateOnFocus = true,
    className,
    variant = 'default',
    ...rest
  } = props;

  return (
    <TabsPrimitive.List
      activateOnFocus={activateOnFocus}
      className={cn(tabsListVariants({ variant }), className)}
      data-slot="tabs-list"
      data-variant={variant}
      {...rest}
    />
  );
};

export const TabsTrigger = (props: TabsPrimitive.Tab.Props) => {
  const { className, ...rest } = props;

  return (
    <TabsPrimitive.Tab
      className={cn(
        "border-line group-data-[variant=default]/tabs-list:data-active:shadow-raised text-text-subtle hover:text-text-default focus-visible:border-border-focused focus-visible:outline-border-focused focus-visible:ring-border-focused disabled:text-text-disabled aria-disabled:text-text-disabled relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start focus-visible:ring-(length:--ds-border-width-focused) focus-visible:outline-1 disabled:pointer-events-none has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1 aria-disabled:pointer-events-none group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        'group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent',
        'data-active:bg-surface-raised data-active:text-text-selected',
        'after:bg-border-selected after:absolute after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-end-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
        className,
      )}
      data-slot="tabs-trigger"
      {...rest}
    />
  );
};

export const TabsContent = (props: TabsPrimitive.Panel.Props) => {
  const { className, ...rest } = props;

  return (
    <TabsPrimitive.Panel
      className={cn(
        'flex-1 text-sm outline-none',
        // The panel is a tab stop. Its ring is drawn inside it, where no
        // parent overflow clips it and no content covers it.
        'focus-visible:outline-border-focused focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-solid',
        className,
      )}
      data-slot="tabs-content"
      {...rest}
    />
  );
};
