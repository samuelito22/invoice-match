import { ChevronDownIcon } from 'lucide-react';
import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const nativeSelectVariants = tv({
  base: 'border-border-input placeholder:text-text-subtlest selection:bg-background-brand-bold selection:text-text-inverse bg-background-input hover:bg-background-input-hovered hover:border-border-input-hovered focus-visible:bg-background-input-pressed focus-visible:border-border-information focus-visible:ring-border-information/30 aria-invalid:border-border-danger h-8 w-full min-w-0 appearance-none rounded-md border-line py-1 pe-8 ps-2.5 text-sm transition-colors select-none focus-visible:ring-(length:--ds-border-width-focused) data-[size=sm]:h-7 data-[size=sm]:rounded-sm data-[size=sm]:py-0.5 outline-none disabled:pointer-events-none disabled:cursor-not-allowed',
  defaultVariants: {
    size: 'md',
  },
  variants: {
    // biome-ignore assist/source/useSortedKeys: size scale sm→lg
    size: {
      sm: '',
      md: '',
      /** shadcn/ui's name for `md`. */
      default: '',
      lg: '',
    },
  },
});

interface NativeSelectProps
  extends
    Omit<React.ComponentProps<'select'>, 'size'>,
    VariantProps<typeof nativeSelectVariants> {
  /**
   * Whether the select is invalid.
   *
   * @default false
   */
  invalid?: boolean;
}

export const NativeSelect = (props: NativeSelectProps) => {
  const { size = 'md', invalid, className, dir, ...rest } = props;

  return (
    <div
      className={cn(
        'group/native-select has-[select:disabled]:text-text-disabled relative w-fit',
        className,
      )}
      data-size={size === 'md' ? 'default' : size}
      data-slot="native-select-wrapper"
      // The chevron sits at the wrapper's end, so the wrapper takes the
      // direction too: on the `<select>` alone, `dir` would turn the text
      // around and leave the chevron on the page's side, over it.
      dir={dir}
    >
      <select
        aria-invalid={invalid}
        className={cn(nativeSelectVariants({ size }))}
        data-size={size === 'md' ? 'default' : size}
        data-slot="native-select"
        dir={dir}
        {...rest}
      />
      <ChevronDownIcon
        aria-hidden="true"
        className="text-icon-subtle pointer-events-none absolute end-2.5 top-1/2 size-4 -translate-y-1/2 select-none"
        data-slot="native-select-icon"
      />
    </div>
  );
};

export const NativeSelectOption = (props: React.ComponentProps<'option'>) => {
  const { className, ...rest } = props;

  return (
    <option
      className={cn('bg-surface-overlay text-text-default', className)}
      data-slot="native-select-option"
      {...rest}
    />
  );
};

export const NativeSelectOptGroup = (
  props: React.ComponentProps<'optgroup'>,
) => {
  const { className, ...rest } = props;

  return (
    <optgroup
      className={cn('bg-surface-overlay text-text-default', className)}
      data-slot="native-select-optgroup"
      {...rest}
    />
  );
};
