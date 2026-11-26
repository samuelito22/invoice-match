'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import type React from 'react';

import { cn } from '@/shared/lib/utils';
import { FieldLabel } from '@/shared/ui/field';

export const RadioGroup = (props: RadioGroupPrimitive.Props) => {
  const { className, ...rest } = props;

  return (
    <RadioGroupPrimitive
      className={cn('grid w-full gap-2', className)}
      data-slot="radio-group"
      {...rest}
    />
  );
};

export const RadioGroupText = (
  props: React.ComponentProps<typeof FieldLabel>,
) => {
  const { children, ...rest } = props;

  return (
    <FieldLabel data-slot="radio-group-item-text" {...rest}>
      {children}
    </FieldLabel>
  );
};

export const RadioGroupLabel = (
  props: React.ComponentProps<typeof FieldLabel>,
) => {
  const { children, ...rest } = props;

  return (
    <FieldLabel data-slot="radio-group-label" {...rest}>
      {children}
    </FieldLabel>
  );
};

export const RadioGroupItem = (props: RadioPrimitive.Root.Props) => {
  const { className, ...rest } = props;

  return (
    <RadioPrimitive.Root
      className={cn(
        'border-border-input bg-background-input not-data-disabled:hover:bg-background-input-hovered not-data-disabled:hover:border-border-input-hovered not-data-disabled:active:bg-background-input-pressed not-data-disabled:data-checked:hover:bg-background-selected-bold-hovered not-data-disabled:data-checked:active:bg-background-selected-bold-pressed data-checked:bg-background-selected-bold data-checked:text-text-inverse data-checked:border-border-selected aria-invalid:aria-checked:border-border-selected aria-invalid:border-border-danger focus-visible:border-border-focused focus-visible:ring-border-focused group-has-[:focus-visible]/field-label:not-data-checked:border-border-input group-has-[:focus-visible]/field-label:data-checked:border-border-selected group/radio-group-item peer border-line data-disabled:text-text-disabled data-disabled:bg-background-disabled data-disabled:border-border-disabled relative flex aspect-square size-4 shrink-0 rounded-full outline-none group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-(length:--ds-border-width-focused) data-disabled:cursor-not-allowed',
        className,
      )}
      data-slot="radio-group-item"
      {...rest}
    >
      <RadioPrimitive.Indicator
        className="flex size-4 items-center justify-center"
        data-slot="radio-group-indicator"
      >
        <span className="bg-icon-inverse absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
};
