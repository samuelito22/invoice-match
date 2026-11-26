'use client';

import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import type React from 'react';

import { cn } from '@/shared/lib/utils';

export const Avatar = (
  props: AvatarPrimitive.Root.Props & {
    size?: 'default' | 'sm' | 'lg';
  },
) => {
  const { className, size = 'default', ...rest } = props;

  return (
    <AvatarPrimitive.Root
      className={cn(
        'group/avatar after:border-line after:border-border-default relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6',
        className,
      )}
      data-size={size}
      data-slot="avatar"
      {...rest}
    />
  );
};

export const AvatarImage = (props: AvatarPrimitive.Image.Props) => {
  const { className, ...rest } = props;

  return (
    <AvatarPrimitive.Image
      // With `keepMounted`, the image stays in the page while it loads and
      // after it fails. Loading, it is invisible rather than `display: none`,
      // so the fallback fills the circle and `loading="lazy"` still fetches.
      className={cn(
        'aspect-square size-full rounded-full object-cover data-error:hidden data-loading:invisible data-loading:absolute data-loading:inset-0',
        className,
      )}
      data-slot="avatar-image"
      {...rest}
    />
  );
};

export const AvatarFallback = (props: AvatarPrimitive.Fallback.Props) => {
  const { className, ...rest } = props;

  return (
    <AvatarPrimitive.Fallback
      className={cn(
        'bg-background-neutral text-text-subtle flex size-full items-center justify-center rounded-full text-sm group-data-[size=sm]/avatar:text-xs',
        className,
      )}
      data-slot="avatar-fallback"
      {...rest}
    />
  );
};

export const AvatarBadge = (props: React.ComponentProps<'span'>) => {
  const { className, ...rest } = props;

  return (
    <span
      className={cn(
        'bg-background-brand-bold text-text-inverse ring-surface absolute inset-e-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-blend-color ring-2 select-none',
        'group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden',
        'group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2',
        'group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2',
        className,
      )}
      data-slot="avatar-badge"
      {...rest}
    />
  );
};

export const AvatarGroup = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'group/avatar-group *:data-[slot=avatar]:ring-surface flex -space-x-2 *:data-[slot=avatar]:ring-2',
        className,
      )}
      data-slot="avatar-group"
      {...rest}
    />
  );
};

export const AvatarGroupCount = (props: React.ComponentProps<'div'>) => {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        'bg-background-neutral text-text-subtle ring-surface relative flex size-8 shrink-0 items-center justify-center rounded-full text-sm ring-2 group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3',
        className,
      )}
      data-slot="avatar-group-count"
      {...rest}
    />
  );
};
