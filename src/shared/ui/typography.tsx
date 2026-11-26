import type React from 'react';
import type { VariantProps } from 'tailwind-variants';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

/** The tag each variant renders unless `as` says otherwise. */
const headingTags: Record<NonNullable<HeadingVariant>, HeadingTag> = {
  compact: 'h4',
  dialog: 'h2',
  page: 'h1',
  section: 'h3',
};

export const headingVariants = tv({
  base: 'text-text-default font-semibold text-balance',
  defaultVariants: {
    variant: 'section',
  },
  variants: {
    /**
     * What the heading titles: a `page`, a `dialog` or sheet, a `section` or
     * card, or a `compact` card.
     */
    variant: {
      compact: 'text-base',
      dialog: 'text-xl',
      page: 'text-2xl',
      section: 'text-lg',
    },
  },
});

type HeadingVariant = VariantProps<typeof headingVariants>['variant'];

export interface HeadingProps
  extends
    Omit<React.ComponentProps<'h1'>, 'ref'>,
    VariantProps<typeof headingVariants> {
  /** The tag to render, when the document outline needs another level. */
  as?: HeadingTag;
}

export const Heading = (props: HeadingProps) => {
  const { as, className, variant = 'section', ...rest } = props;
  const Tag = as ?? headingTags[variant ?? 'section'];

  return (
    <Tag
      className={cn(headingVariants({ variant }), className)}
      data-slot="heading"
      {...rest}
    />
  );
};

export const textVariants = tv({
  base: '',
  defaultVariants: {
    size: 'md',
    variant: 'default',
    weight: 'regular',
  },
  variants: {
    /** Large body text, default content, or a caption and helper message. */
    size: {
      lg: 'text-base',
      md: 'text-sm',
      sm: 'text-xs',
    },
    /**
     * The foreground role: primary content, supporting `subtle` text,
     * `subtlest` metadata and helper text, or a critical `danger` message.
     */
    variant: {
      danger: 'text-text-danger',
      default: 'text-text-default',
      subtle: 'text-text-subtle',
      subtlest: 'text-text-subtlest',
    },
    /** `medium` for labels and text beside icons. */
    weight: {
      medium: 'font-medium',
      regular: 'font-normal',
    },
  },
});

export interface TextProps
  extends
    Omit<React.ComponentProps<'p'>, 'ref'>,
    VariantProps<typeof textVariants> {
  as?: 'div' | 'p' | 'span';
}

export const Text = (props: TextProps) => {
  const { as: Tag = 'p', className, size, variant, weight, ...rest } = props;

  return (
    <Tag
      className={cn(textVariants({ size, variant, weight }), className)}
      data-slot="text"
      {...rest}
    />
  );
};
