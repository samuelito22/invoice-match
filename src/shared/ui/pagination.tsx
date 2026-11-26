import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from 'lucide-react';
import type React from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';

export const Pagination = (props: React.ComponentProps<'nav'>) => {
  const { className, ...rest } = props;

  return (
    <nav
      aria-label="pagination"
      className={cn('mx-auto flex w-full justify-center', className)}
      data-slot="pagination"
      {...rest}
    />
  );
};

export const PaginationContent = (props: React.ComponentProps<'ul'>) => {
  const { className, ...rest } = props;

  return (
    <ul
      className={cn('flex items-center gap-0.5', className)}
      data-slot="pagination-content"
      {...rest}
    />
  );
};

export const PaginationItem = (props: React.ComponentProps<'li'>) => (
  <li data-slot="pagination-item" {...props} />
);

type PaginationLinkProps = {
  /**
   * Marks the link as the current page: outlined, and `aria-current="page"`.
   */
  isActive?: boolean;
} & Pick<React.ComponentProps<typeof Button>, 'size'> &
  React.ComponentProps<'a'>;

export const PaginationLink = (props: PaginationLinkProps) => {
  const { className, isActive, size = 'icon-md', ...rest } = props;

  return (
    <Button
      className={cn('', className)}
      nativeButton={false}
      render={
        <a
          aria-current={isActive ? 'page' : undefined}
          data-active={isActive}
          data-slot="pagination-link"
          {...rest}
        />
      }
      size={size}
      variant={isActive ? 'outline' : 'ghost'}
    />
  );
};

export const PaginationPrevious = (
  props: React.ComponentProps<typeof PaginationLink> & {
    /** The button's label, beside its arrow. */
    text?: string;
  },
) => {
  const { className, text = 'Previous', children, ...rest } = props;

  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn('ps-1.5!', className)}
      size="md"
      {...rest}
    >
      {children ?? (
        <>
          <ChevronLeftIcon
            aria-hidden="true"
            className="rtl:rotate-180"
            data-icon="inline-start"
          />
          <span className="hidden sm:block">{text}</span>
        </>
      )}
    </PaginationLink>
  );
};

export const PaginationNext = (
  props: React.ComponentProps<typeof PaginationLink> & {
    /** The button's label, beside its arrow. */
    text?: string;
  },
) => {
  const { className, text = 'Next', children, ...rest } = props;

  return (
    <PaginationLink
      aria-label="Go to next page"
      className={cn('pe-1.5!', className)}
      size="md"
      {...rest}
    >
      {children ?? (
        <>
          <span className="hidden sm:block">{text}</span>
          <ChevronRightIcon
            aria-hidden="true"
            className="rtl:rotate-180"
            data-icon="inline-end"
          />
        </>
      )}
    </PaginationLink>
  );
};

export const PaginationEllipsis = (props: React.ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      data-slot="pagination-ellipsis"
      {...rest}
    >
      <MoreHorizontalIcon aria-hidden="true" />
      <span className="sr-only">More pages</span>
    </span>
  );
};
