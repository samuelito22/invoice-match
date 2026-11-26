'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react';
import type React from 'react';

import { cn } from '@/shared/lib/utils';

export const Breadcrumb = (props: React.ComponentProps<'nav'>) => {
  const { className, ...rest } = props;

  return (
    <nav
      aria-label="breadcrumb"
      className={cn('', className)}
      data-slot="breadcrumb"
      {...rest}
    />
  );
};

export const BreadcrumbList = (props: React.ComponentProps<'ol'>) => {
  const { className, ...rest } = props;

  return (
    <ol
      className={cn(
        'text-text-subtlest flex flex-wrap items-center gap-1.5 text-sm wrap-break-word',
        className,
      )}
      data-slot="breadcrumb-list"
      {...rest}
    />
  );
};

export const BreadcrumbItem = (props: React.ComponentProps<'li'>) => {
  const { className, ...rest } = props;

  return (
    <li
      className={cn('inline-flex items-center gap-1', className)}
      data-slot="breadcrumb-item"
      {...rest}
    />
  );
};

export const BreadcrumbLink = (props: useRender.ComponentProps<'a'>) => {
  const { className, render, ...rest } = props;

  return useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(
      {
        className: cn('hover:text-text-default transition-colors', className),
      },
      rest,
    ),
    render,
    state: {
      slot: 'breadcrumb-link',
    },
  });
};

export const BreadcrumbPage = (props: React.ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    // biome-ignore lint/a11y/useFocusableInteractive: Current page is not a navigable control.
    // biome-ignore lint/a11y/useSemanticElements: Breadcrumb current page uses role=link.
    <span
      aria-current="page"
      aria-disabled="true"
      className={cn('text-text-default font-normal', className)}
      data-slot="breadcrumb-page"
      role="link"
      {...rest}
    />
  );
};

export const BreadcrumbSeparator = (props: React.ComponentProps<'li'>) => {
  const { children, className, ...rest } = props;

  return (
    <li
      aria-hidden="true"
      className={cn('[&>svg]:size-3.5', className)}
      data-slot="breadcrumb-separator"
      role="presentation"
      {...rest}
    >
      {children ?? <ChevronRightIcon className="rtl:rotate-180" />}
    </li>
  );
};

export const BreadcrumbEllipsis = (props: React.ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-5 items-center justify-center [&>svg]:size-4',
        className,
      )}
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      {...rest}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More</span>
    </span>
  );
};
