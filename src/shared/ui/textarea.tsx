'use client';

import { Field as FieldPrimitive } from '@base-ui/react/field';
import type React from 'react';

import { cn } from '@/shared/lib/utils';

export const Textarea = (props: React.ComponentProps<'textarea'>) => {
  const { className, ...rest } = props;

  return (
    // Base UI's field control, drawn as a textarea: inside a `Field` it takes
    // the field's state (`aria-invalid` from its `invalid`), as Input does.
    <FieldPrimitive.Control
      className={cn(
        'border-border-input bg-background-input hover:bg-background-input-hovered hover:border-border-input-hovered focus-visible:bg-background-input-pressed focus-visible:border-border-information focus-visible:ring-border-information/30 aria-invalid:border-border-danger disabled:bg-background-disabled disabled:border-border-disabled border-line placeholder:text-text-subtlest disabled:text-text-disabled flex field-sizing-content min-h-16 w-full rounded-md px-2.5 py-2 text-sm transition-colors outline-none focus-visible:ring-(length:--ds-border-width-focused) disabled:cursor-not-allowed',
        className,
      )}
      data-slot="textarea"
      render={<textarea />}
      // The control's props are typed for an `<input>`; these are a
      // textarea's, which it passes on to the element it renders.
      {...(rest as FieldPrimitive.Control.Props)}
    />
  );
};
