'use client';

import { Switch as SwitchPrimitive } from '@base-ui/react/switch';

import { cn } from '@/shared/lib/utils';

export const Switch = (
  props: SwitchPrimitive.Root.Props & {
    size?: 'sm' | 'default';
  },
) => {
  const { className, size = 'default', ...rest } = props;

  return (
    <SwitchPrimitive.Root
      className={cn(
        'data-checked:bg-background-selected-bold not-data-disabled:data-checked:hover:bg-background-selected-bold-hovered not-data-disabled:data-checked:active:bg-background-selected-bold-pressed data-unchecked:bg-background-neutral-bold not-data-disabled:data-unchecked:hover:bg-background-neutral-bold-hovered not-data-disabled:data-unchecked:active:bg-background-neutral-bold-pressed data-disabled:data-checked:bg-background-disabled data-disabled:data-unchecked:bg-background-disabled focus-visible:border-border-focused focus-visible:ring-border-focused aria-invalid:border-border-danger border-line peer group/switch data-disabled:text-text-disabled relative inline-flex shrink-0 items-center rounded-full border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-(length:--ds-border-width-focused) data-disabled:cursor-not-allowed data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px]',
        className,
      )}
      data-size={size}
      data-slot="switch"
      {...rest}
    >
      <SwitchPrimitive.Thumb
        className="bg-surface pointer-events-none block rounded-full ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 [&:dir(rtl):is([data-checked],[data-state=checked])]:translate-x-[calc(2px_-_100%)]"
        data-slot="switch-thumb"
      />
    </SwitchPrimitive.Root>
  );
};
