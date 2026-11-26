'use client';

import { Dialog as SheetPrimitive } from '@base-ui/react/dialog';
import { XIcon } from 'lucide-react';
import type React from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';

export const Sheet = (props: SheetPrimitive.Root.Props) => (
  <SheetPrimitive.Root data-slot="sheet" {...props} />
);

export const SheetTrigger = (props: SheetPrimitive.Trigger.Props) => (
  <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
);

export const SheetClose = (props: SheetPrimitive.Close.Props) => (
  <SheetPrimitive.Close data-slot="sheet-close" {...props} />
);

export const SheetPortal = (props: SheetPrimitive.Portal.Props) => (
  <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
);

export const SheetOverlay = (props: SheetPrimitive.Backdrop.Props) => {
  const { className, ...rest } = props;

  return (
    <SheetPrimitive.Backdrop
      className={cn(
        'bg-blanket fixed inset-0 z-50 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs',
        className,
      )}
      data-slot="sheet-overlay"
      {...rest}
    />
  );
};

interface SheetContentProps extends SheetPrimitive.Popup.Props {
  /**
   * Show close button at the top right corner
   *
   * @default true
   */
  showCloseButton?: boolean;
  /**
   * Edge of the screen where the sheet appears.
   *
   * @default "right"
   */
  side?: 'top' | 'right' | 'bottom' | 'left';
}

export const SheetContent = (props: SheetContentProps) => {
  const {
    className,
    children,
    side = 'right',
    showCloseButton = true,
    ...rest
  } = props;

  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        className={cn(
          'bg-surface-overlay text-text-default shadow-overlay data-[side=bottom]:border-t-line data-[side=left]:border-r-line data-[side=right]:border-l-line data-[side=top]:border-b-line fixed z-50 flex flex-col gap-4 bg-clip-padding text-sm transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem] data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm',
          className,
        )}
        data-side={side}
        data-slot="sheet-content"
        {...rest}
      >
        {children}
        {showCloseButton ? (
          <SheetClose
            render={
              <Button
                className="absolute end-3 top-3 z-10"
                size="icon-sm"
                variant="ghost"
              />
            }
          >
            <XIcon aria-hidden="true" />
            <span className="sr-only">Close</span>
          </SheetClose>
        ) : null}
      </SheetPrimitive.Popup>
    </SheetPortal>
  );
};

interface SheetHeaderProps extends React.ComponentProps<'div'> {
  /**
   * The description of the sheet
   */
  description?: string;
  /**
   * The title of the sheet
   */
  title?: string;
}

export const SheetHeader = (props: SheetHeaderProps) => {
  const { className, title, description, children, ...rest } = props;

  return (
    <div
      className={cn('flex flex-col gap-0.5 p-4', className)}
      data-slot="sheet-header"
      {...rest}
    >
      {title ? <SheetTitle>{title}</SheetTitle> : null}
      {description ? <SheetDescription>{description}</SheetDescription> : null}
      {!title && typeof children === 'string' ? (
        <SheetTitle>{children}</SheetTitle>
      ) : (
        children
      )}
    </div>
  );
};

export const SheetFooter = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn('mt-auto flex flex-col gap-2 p-4', className)}
      data-slot="sheet-footer"
      {...rest}
    />
  );
};

export const SheetTitle = (props: SheetPrimitive.Title.Props) => {
  const { className, ...rest } = props;

  return (
    <SheetPrimitive.Title
      className={cn(
        'text-text-default font-heading text-base font-medium',
        className,
      )}
      data-slot="sheet-title"
      {...rest}
    />
  );
};

export const SheetDescription = (props: SheetPrimitive.Description.Props) => {
  const { className, ...rest } = props;

  return (
    <SheetPrimitive.Description
      className={cn('text-text-subtle text-sm', className)}
      data-slot="sheet-description"
      {...rest}
    />
  );
};
