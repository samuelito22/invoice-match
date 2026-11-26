'use client';

import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import type React from 'react';

import { cn } from '@/shared/lib/utils';
import { Button, type ButtonProps } from '@/shared/ui/button';

export const AlertDialog = (props: AlertDialogPrimitive.Root.Props) => (
  <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
);

export const AlertDialogTrigger = (
  props: AlertDialogPrimitive.Trigger.Props,
) => (
  <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
);

export const AlertDialogPortal = (props: AlertDialogPrimitive.Portal.Props) => (
  <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
);

export const AlertDialogOverlay = (
  props: AlertDialogPrimitive.Backdrop.Props,
) => {
  const { className, ...rest } = props;

  return (
    <AlertDialogPrimitive.Backdrop
      className={cn(
        'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 bg-blanket fixed inset-0 isolate z-50 duration-100 supports-backdrop-filter:backdrop-blur-xs',
        className,
      )}
      data-slot="alert-dialog-overlay"
      {...rest}
    />
  );
};

interface AlertDialogContentProps extends AlertDialogPrimitive.Popup.Props {
  size?: 'default' | 'sm';
}

export const AlertDialogContent = (props: AlertDialogContentProps) => {
  const { className, size = 'default', ...rest } = props;

  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        className={cn(
          'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 bg-surface-overlay text-text-default ring-border-default shadow-overlay group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl p-4 ring-1 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm',
          className,
        )}
        data-size={size}
        data-slot="alert-dialog-content"
        {...rest}
      />
    </AlertDialogPortal>
  );
};

interface AlertDialogHeaderProps extends React.ComponentProps<'div'> {
  /**
   * The description of the alert dialog
   */
  description?: string;
  /**
   * The title of the alert dialog
   */
  title?: string;
}

export const AlertDialogHeader = (props: AlertDialogHeaderProps) => {
  const { className, title, description, children, ...rest } = props;

  return (
    <div
      className={cn(
        'grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-start sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]',
        className,
      )}
      data-slot="alert-dialog-header"
      {...rest}
    >
      {title ? <AlertDialogTitle>{title}</AlertDialogTitle> : null}
      {description ? (
        <AlertDialogDescription>{description}</AlertDialogDescription>
      ) : null}
      {!title && typeof children === 'string' ? (
        <AlertDialogTitle>{children}</AlertDialogTitle>
      ) : (
        children
      )}
    </div>
  );
};

export const AlertDialogFooter = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'bg-surface-sunken border-t-line -mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end',
        className,
      )}
      data-slot="alert-dialog-footer"
      {...rest}
    />
  );
};

export const AlertDialogMedia = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        "bg-surface-sunken mb-2 inline-flex size-10 items-center justify-center rounded-md sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6",
        className,
      )}
      data-slot="alert-dialog-media"
      {...rest}
    />
  );
};

export const AlertDialogTitle = (
  props: React.ComponentProps<typeof AlertDialogPrimitive.Title>,
) => {
  const { className, ...rest } = props;

  return (
    <AlertDialogPrimitive.Title
      className={cn(
        'font-heading text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2',
        className,
      )}
      data-slot="alert-dialog-title"
      {...rest}
    />
  );
};

export const AlertDialogDescription = (
  props: React.ComponentProps<typeof AlertDialogPrimitive.Description>,
) => {
  const { className, ...rest } = props;

  return (
    <AlertDialogPrimitive.Description
      className={cn(
        'text-text-subtle *:[a]:hover:text-text-default text-sm text-balance md:text-pretty *:[a]:underline *:[a]:underline-offset-3',
        className,
      )}
      data-slot="alert-dialog-description"
      {...rest}
    />
  );
};

// Closes the dialog after `onClick`, as Cancel does;
// `event.preventBaseUIHandler()` there keeps it open for work that has to
// finish first.
export const AlertDialogAction = (
  props: React.ComponentProps<typeof Button>,
) => {
  const { className, ...rest } = props;

  return (
    <AlertDialogPrimitive.Close
      className={cn('', className)}
      data-slot="alert-dialog-action"
      render={<Button {...rest} />}
    />
  );
};

export const AlertDialogCancel = (
  props: AlertDialogPrimitive.Close.Props &
    Pick<ButtonProps, 'variant' | 'size'>,
) => {
  const { className, variant = 'outline', size = 'md', ...rest } = props;

  return (
    <AlertDialogPrimitive.Close
      className={cn('', className)}
      data-slot="alert-dialog-cancel"
      render={<Button size={size} variant={variant} />}
      {...rest}
    />
  );
};
