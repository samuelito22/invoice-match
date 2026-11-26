'use client';

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import type React from 'react';
import { useSyncExternalStore } from 'react';
import {
  Toaster as Sonner,
  toast as sonnerToast,
  type ToasterProps,
} from 'sonner';

import { cn } from '@/shared/lib/utils';

export const toast = sonnerToast;

export const createToaster = () => toast;

type Theme = NonNullable<ToasterProps['theme']>;

/** The page's theme: a `dark` or `light` class on <html>, else its `color-scheme`. */
const readPageTheme = (): Theme => {
  const root = document.documentElement;
  if (root.classList.contains('dark')) {
    return 'dark';
  }
  if (root.classList.contains('light')) {
    return 'light';
  }
  const scheme = root.style.colorScheme;

  return scheme === 'dark' || scheme === 'light' ? scheme : 'system';
};

const readServerTheme = (): Theme => 'system';

const watchPageTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ['class', 'style'],
    attributes: true,
  });

  return () => observer.disconnect();
};

export const Toaster = (props: ToasterProps) => {
  const { className, icons, style, theme, toastOptions, ...rest } = props;
  const classNames = toastOptions?.classNames;
  // Follows the page's theme, not only the system's: a dark page in a light
  // system would otherwise get light toasts with unreadable text.
  const pageTheme = useSyncExternalStore(
    watchPageTheme,
    readPageTheme,
    readServerTheme,
  );

  // `icons`, `style` and `toastOptions` are merged into this file's own, so
  // passing one keeps the other icons, the theme's colors and `rounded-lg`.
  return (
    <Sonner
      className={cn('toaster group', className)}
      data-slot="toaster"
      richColors
      icons={{
        error: <OctagonXIcon aria-hidden="true" className="size-4" />,
        info: <InfoIcon aria-hidden="true" className="size-4" />,
        loading: (
          <Loader2Icon
            aria-hidden="true"
            className="size-4 animate-spin motion-reduce:animate-none"
          />
        ),
        success: <CircleCheckIcon aria-hidden="true" className="size-4" />,
        warning: <TriangleAlertIcon aria-hidden="true" className="size-4" />,
        ...icons,
      }}
      style={
        {
          '--border-radius': 'var(--radius)',
          '--normal-bg': 'var(--ds-surface-overlay)',
          '--normal-border': 'var(--ds-border)',
          '--normal-text': 'var(--ds-text)',
          // Text stays the default color on the tinted fill, as in `Alert`.
          '--error-bg': 'var(--ds-background-danger)',
          '--error-border': 'var(--ds-border-danger)',
          '--error-text': 'var(--ds-text)',
          '--info-bg': 'var(--ds-background-information)',
          '--info-border': 'var(--ds-border-information)',
          '--info-text': 'var(--ds-text)',
          '--success-bg': 'var(--ds-background-success)',
          '--success-border': 'var(--ds-border-success)',
          '--success-text': 'var(--ds-text)',
          '--warning-bg': 'var(--ds-background-warning)',
          '--warning-border': 'var(--ds-border-warning)',
          '--warning-text': 'var(--ds-text)',
          ...style,
        } as React.CSSProperties
      }
      theme={theme ?? pageTheme}
      toastOptions={{
        ...toastOptions,
        classNames: {
          ...classNames,
          // Icons take the same tokens as `Alert`. Sonner sets its own size,
          // shadow and description color, so those use `!`.
          description: cn('text-text-subtle!', classNames?.description),
          error: cn('[&_[data-icon]]:text-icon-danger', classNames?.error),
          info: cn('[&_[data-icon]]:text-icon-information', classNames?.info),
          success: cn('[&_[data-icon]]:text-icon-success', classNames?.success),
          toast: cn('rounded-lg text-sm! shadow-overlay!', classNames?.toast),
          warning: cn('[&_[data-icon]]:text-icon-warning', classNames?.warning),
        },
      }}
      {...rest}
    />
  );
};
