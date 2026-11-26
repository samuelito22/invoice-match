'use client';

import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { CheckIcon, MinusIcon } from 'lucide-react';

import { cn } from '@/shared/lib/utils';

export const Checkbox = (props: CheckboxPrimitive.Root.Props) => {
  const { className, ...rest } = props;

  return (
    <CheckboxPrimitive.Root
      className={cn(
        'border-border-input bg-background-input not-data-disabled:hover:bg-background-input-hovered not-data-disabled:hover:border-border-input-hovered not-data-disabled:active:bg-background-input-pressed not-data-disabled:data-checked:hover:bg-background-selected-bold-hovered not-data-disabled:data-checked:active:bg-background-selected-bold-pressed data-checked:bg-background-selected-bold data-checked:text-text-inverse data-checked:border-border-selected aria-invalid:aria-checked:border-border-selected aria-invalid:border-border-danger focus-visible:border-border-focused focus-visible:ring-border-focused border-line group-has-disabled/field:text-text-disabled group-has-[:focus-visible]/field-label:not-data-checked:border-border-input group-has-[:focus-visible]/field-label:data-checked:border-border-selected peer data-disabled:text-text-disabled data-disabled:bg-background-disabled data-disabled:border-border-disabled relative flex size-4 shrink-0 items-center justify-center rounded-xs transition-colors outline-none group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-(length:--ds-border-width-focused) data-disabled:cursor-not-allowed',
        className,
      )}
      data-slot="checkbox"
      {...rest}
    >
      <CheckboxPrimitive.Indicator
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
        data-slot="checkbox-indicator"
        // Base UI shows the indicator for `indeterminate` too: a dash there.
        render={(indicatorProps, state) => (
          <span {...indicatorProps}>
            {state.indeterminate ? (
              <MinusIcon aria-hidden="true" />
            ) : (
              <CheckIcon aria-hidden="true" />
            )}
          </span>
        )}
      />
    </CheckboxPrimitive.Root>
  );
};
