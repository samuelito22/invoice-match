'use client';

import { OTPInput, OTPInputContext } from 'input-otp';
import { MinusIcon } from 'lucide-react';
import type React from 'react';
import { useContext, useState } from 'react';

import { cn } from '@/shared/lib/utils';

export const InputOTP = (
  props: React.ComponentProps<typeof OTPInput> & {
    /** Classes for the container around the slots. */
    containerClassName?: string;
  },
) => {
  const {
    className,
    containerClassName,
    defaultValue,
    onChange,
    type = 'text',
    value,
    ...rest
  } = props;
  const [uncontrolledValue, setUncontrolledValue] = useState(
    typeof defaultValue === 'string' ? defaultValue : '',
  );

  return (
    <OTPInput
      {...rest}
      className={cn('disabled:cursor-not-allowed', className)}
      containerClassName={cn(
        'gap-2 flex w-fit items-center [direction:ltr] has-disabled:text-text-disabled',
        containerClassName,
      )}
      data-slot="input-otp"
      onChange={(nextValue) => {
        if (value === undefined) {
          setUncontrolledValue(nextValue);
        }
        onChange?.(nextValue);
      }}
      spellCheck={false}
      type={type}
      value={value ?? uncontrolledValue}
    />
  );
};

export const InputOTPGroup = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'has-aria-invalid:border-border-danger flex items-center rounded-md',
        className,
      )}
      data-slot="input-otp-group"
      {...rest}
    />
  );
};

export const InputOTPSlot = (
  props: React.ComponentProps<'div'> & {
    index: number;
  },
) => {
  const { index, className, ...rest } = props;
  const inputOTPContext = useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      className={cn(
        'bg-background-input border-border-input data-[active=true]:bg-background-input-pressed data-[active=true]:border-border-information data-[active=true]:ring-border-information/30 aria-invalid:border-border-danger data-[active=true]:aria-invalid:border-border-danger border-y-line border-e-line first:border-s-line relative flex size-8 items-center justify-center text-sm transition-all outline-none first:rounded-s-md last:rounded-e-md data-[active=true]:z-10 data-[active=true]:ring-(length:--ds-border-width-focused)',
        className,
      )}
      data-active={isActive}
      data-slot="input-otp-slot"
      {...rest}
    >
      {char}
      {hasFakeCaret ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-text-default h-4 w-px duration-1000" />
        </div>
      ) : null}
    </div>
  );
};

export const InputOTPSeparator = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    // biome-ignore lint/a11y/useSemanticElements: the separator draws an icon, which an <hr> can't hold.
    <div
      className={cn(
        "flex items-center [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="input-otp-separator"
      role="separator"
      {...rest}
    >
      <MinusIcon aria-hidden="true" className="size-4" />
    </div>
  );
};
