'use client';

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';

import { cn } from '@/shared/lib/utils';

const accordionRootClassName = cn(
  'cn-accordion group/accordion flex w-full flex-col',
);

export const Accordion = (props: AccordionPrimitive.Root.Props) => {
  const { className, ...rest } = props;

  return (
    <AccordionPrimitive.Root
      className={cn(accordionRootClassName, className)}
      data-slot="accordion"
      {...rest}
    />
  );
};

export const AccordionItem = (props: AccordionPrimitive.Item.Props) => {
  const { className, ...rest } = props;

  return (
    <AccordionPrimitive.Item
      className={cn('not-last:border-b-line [overflow-anchor:none]', className)}
      data-slot="accordion-item"
      {...rest}
    />
  );
};

export const AccordionTrigger = (props: AccordionPrimitive.Trigger.Props) => {
  const { className, children, ...rest } = props;

  return (
    <AccordionPrimitive.Header className="contents">
      <AccordionPrimitive.Trigger
        className={cn(
          'focus-visible:ring-border-focused focus-visible:border-border-focused focus-visible:after:border-border-focused **:data-[slot=accordion-trigger-icon]:text-text-subtle group/accordion-trigger border-line disabled:text-text-disabled aria-disabled:text-text-disabled relative flex w-full flex-1 items-start justify-between rounded-lg border-transparent py-2.5 text-start text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-(length:--ds-border-width-focused) disabled:pointer-events-none aria-disabled:pointer-events-none **:data-[slot=accordion-trigger-icon]:ms-auto **:data-[slot=accordion-trigger-icon]:size-4',
          className,
        )}
        data-slot="accordion-trigger"
        {...rest}
      >
        {children}
        <ChevronDownIcon
          aria-hidden="true"
          className="pointer-events-none ms-auto shrink-0 group-aria-expanded/accordion-trigger:hidden"
          data-slot="accordion-trigger-icon"
        />
        <ChevronUpIcon
          aria-hidden="true"
          className="pointer-events-none ms-auto hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
          data-slot="accordion-trigger-icon"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
};

export const AccordionContent = (props: AccordionPrimitive.Panel.Props) => {
  const { className, children, ...rest } = props;

  return (
    <AccordionPrimitive.Panel
      className="data-open:animate-accordion-down data-closed:animate-accordion-up overflow-hidden text-sm"
      data-slot="accordion-content"
      {...rest}
    >
      <div
        className={cn(
          'h-(--accordion-panel-height) pt-0 pb-2.5 data-ending-style:h-0 data-starting-style:h-0',
          '[&_a]:hover:text-text-default [&_a]:underline [&_a]:underline-offset-3',
          '[&_p:not(:last-child)]:mb-4',
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
};
