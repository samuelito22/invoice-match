'use client';

import { GripVerticalIcon } from 'lucide-react';
import {
  Group,
  type GroupProps,
  Panel,
  type PanelProps,
  Separator,
  type SeparatorProps,
} from 'react-resizable-panels';

import { cn } from '@/shared/lib/utils';

export const Resizable = (props: GroupProps) => {
  const { className, ...rest } = props;

  return (
    <Group
      className={cn('flex h-full w-full', className)}
      data-slot="resizable"
      {...rest}
    />
  );
};

export const ResizablePanel = (props: PanelProps) => (
  <Panel data-slot="resizable-panel" {...props} />
);

interface ResizableResizeTriggerProps extends SeparatorProps {
  /**
   * Whether to show the handle
   *
   * @default false
   */
  withHandle?: boolean;
}

export const ResizableResizeTrigger = (props: ResizableResizeTriggerProps) => {
  const { withHandle = false, className, ...rest } = props;

  return (
    <Separator
      aria-label="Resize"
      className={cn(
        'bg-border-default ring-offset-surface relative flex w-px items-center justify-center',
        'after:absolute after:inset-y-0 after:inset-s-1/2 after:w-1 after:-translate-x-1/2',
        'focus-visible:ring-border-focused focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden',
        'aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full',
        'aria-[orientation=horizontal]:after:inset-s-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full',
        'aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2',
        '[&[aria-orientation=horizontal]>div]:rotate-90',
        className,
      )}
      data-slot="resizable-resize-trigger"
      {...rest}
    >
      {withHandle ? (
        <div
          className={cn(
            'bg-border-default z-10 h-6 w-1 rounded-lg',
            'flex h-4 w-3 items-center justify-center',
            'border-line bg-border-default rounded-xs',
          )}
        >
          <GripVerticalIcon aria-hidden="true" className="size-2.5" />
        </div>
      ) : null}
    </Separator>
  );
};

export const ResizablePanelGroup = Resizable;
export const ResizableHandle = ResizableResizeTrigger;
