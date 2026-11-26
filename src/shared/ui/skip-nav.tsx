import type React from 'react';

import { createPolymorphic } from '@/shared/lib/as-child';
import { cn } from '@/shared/lib/utils';

const ark = {
  a: createPolymorphic('a'),
};

const SKIP_NAV_ID = 'skip-nav-content';

export interface SkipNavLinkProps extends React.ComponentProps<typeof ark.a> {
  /**
   * The id of the element to skip to.
   *
   * @default "skip-nav-content"
   */
  id?: string;
}

export const SkipNavLink = (props: SkipNavLinkProps) => {
  const { id = SKIP_NAV_ID, className, children, ...rest } = props;

  return (
    <ark.a
      className={cn(
        'focus:fixed focus:inset-s-4 focus:top-4 focus:z-9999',
        'focus:px-4 focus:py-2',
        'focus:bg-background-brand-bold',
        'focus:text-text-inverse focus:text-sm',
        'sr-only focus:not-sr-only',
        'focus:rounded-lg',
        'focus:ring-border-focused focus:ring-2 focus:outline-none',
        className,
      )}
      data-slot="skip-nav-link"
      href={`#${id}`}
      {...rest}
    >
      {children ?? 'Skip to content'}
    </ark.a>
  );
};

export interface SkipNavContentProps extends React.ComponentProps<'div'> {
  /**
   * The id that SkipNavLink links to.
   *
   * @default "skip-nav-content"
   */
  id?: string;
}

export const SkipNavContent = (props: SkipNavContentProps) => {
  const { id = SKIP_NAV_ID, className, ...rest } = props;

  return (
    <div
      className={cn('outline-none', className)}
      data-slot="skip-nav-content"
      id={id}
      tabIndex={-1}
      {...rest}
    />
  );
};
