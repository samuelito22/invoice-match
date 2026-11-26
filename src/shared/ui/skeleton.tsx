import type React from 'react';

import { cn } from '@/shared/lib/utils';

export const Skeleton = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'bg-skeleton animate-pulse rounded-md motion-reduce:animate-none',
        className,
      )}
      data-slot="skeleton"
      {...rest}
    />
  );
};
