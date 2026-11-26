'use client';

import type React from 'react';

import { createPolymorphic } from '@/shared/lib/as-child';
import { cn } from '@/shared/lib/utils';

const ark = {
  a: createPolymorphic('a'),
  div: createPolymorphic('div'),
};

export const LinkBox = (props: React.ComponentProps<typeof ark.div>) => {
  const { className, ...rest } = props;

  return (
    <ark.div
      className={cn(
        'relative',
        '[&_a[href]:not([data-slot=link-overlay])]:relative [&_a[href]:not([data-slot=link-overlay])]:z-1',
        className,
      )}
      data-slot="link-box"
      {...rest}
    />
  );
};

export const LinkOverlay = (props: React.ComponentProps<typeof ark.a>) => {
  const { className, ...rest } = props;

  return (
    <ark.a
      className={cn(
        'static',
        '-mx-1 -my-0.5 px-1 py-0.5',
        'border-line rounded-md border-transparent',
        "before:absolute before:inset-0 before:z-0 before:block before:h-full before:w-full before:content-['']",
        'focus-visible:border-border-selected focus-visible:ring-border-focused outline-none focus-visible:ring-(length:--ds-border-width-focused)',
        className,
      )}
      data-slot="link-overlay"
      {...rest}
    />
  );
};
