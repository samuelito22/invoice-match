'use client';

import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area';

import { cn } from '@/shared/lib/utils';

export const ScrollArea = (props: ScrollAreaPrimitive.Root.Props) => {
  const { className, children, ...rest } = props;

  return (
    <ScrollAreaPrimitive.Root
      className={cn('relative flex flex-col', className)}
      data-slot="scroll-area"
      {...rest}
    >
      <ScrollAreaPrimitive.Viewport
        className="focus-visible:ring-border-focused size-full min-h-0 rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-(length:--ds-border-width-focused) focus-visible:outline-1"
        data-slot="scroll-area-viewport"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
};

export const ScrollBar = (props: ScrollAreaPrimitive.Scrollbar.Props) => {
  const { className, orientation = 'vertical', ...rest } = props;

  return (
    <ScrollAreaPrimitive.Scrollbar
      className={cn(
        'data-horizontal:border-t-line data-vertical:border-s-line flex touch-none p-px transition-colors select-none data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-s-transparent',
        className,
      )}
      data-orientation={orientation}
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      {...rest}
    >
      <ScrollAreaPrimitive.Thumb
        className="bg-border-default relative flex-1 rounded-full"
        data-slot="scroll-area-thumb"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
};
