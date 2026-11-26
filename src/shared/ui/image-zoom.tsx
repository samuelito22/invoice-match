'use client';

import type React from 'react';
import Zoom, { type UncontrolledProps } from 'react-medium-image-zoom';

import { cn } from '@/shared/lib/utils';

export interface ImageZoomProps extends Omit<
  React.ComponentProps<'img'>,
  'children'
> {
  /**
   * Custom trigger. Zoom finds the first `img`, `svg`, `[role="img"]`, or `[data-zoom]`.
   */
  children?: React.ReactNode;
  /**
   * Props for `react-medium-image-zoom`.
   */
  rmiz?: Omit<UncontrolledProps, 'children' | 'zoomImg'>;
  /**
   * Image props when zoomed. Defaults to the trigger `src`.
   */
  zoomInProps?: React.ComponentProps<'img'>;
}

export const ImageZoom = (props: ImageZoomProps) => {
  const {
    alt = '',
    children,
    className,
    height,
    rmiz,
    width,
    zoomInProps,
    ...rest
  } = props;
  const src = typeof rest.src === 'string' ? rest.src : undefined;
  // `zoomImg` only for a separate zoom image: with a `src` in it, the library
  // treats the image as scalable and fills the window with it, so the same
  // file would be blown up past its natural size.
  const zoomImg =
    zoomInProps === undefined ? undefined : { src, ...zoomInProps };

  return (
    <Zoom wrapElement="span" zoomMargin={20} {...rmiz} zoomImg={zoomImg}>
      {children ?? (
        <img
          alt={alt}
          className={cn('h-auto w-full', className)}
          height={height}
          width={width}
          {...rest}
        />
      )}
    </Zoom>
  );
};
