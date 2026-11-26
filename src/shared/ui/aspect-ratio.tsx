import type React from 'react';

import { cn } from '@/shared/lib/utils';

interface AspectRatioProps extends React.ComponentProps<'div'> {
  /** Width divided by height, such as `16 / 9`. */
  ratio?: number;
}

export const AspectRatio = (props: AspectRatioProps) => {
  const { ratio = 1, className, style, ...rest } = props;

  return (
    <div
      className={cn('relative aspect-(--ratio)', className)}
      data-slot="aspect-ratio"
      style={{ '--ratio': ratio, ...style } as React.CSSProperties}
      {...rest}
    />
  );
};
