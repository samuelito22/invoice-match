'use client';

import { useDirection } from '@base-ui/react/direction-provider';
import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui/react/navigation-menu';
import { ChevronDownIcon } from 'lucide-react';
import type React from 'react';

import { tv } from '@/shared/lib/tv';
import { cn } from '@/shared/lib/utils';

export const NavigationMenu = (
  props: NavigationMenuPrimitive.Root.Props &
    Pick<NavigationMenuPrimitive.Positioner.Props, 'align'>,
) => {
  const { align = 'start', className, children, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Root
      className={cn(
        'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
        className,
      )}
      data-slot="navigation-menu"
      {...rest}
    >
      {children}
      <NavigationMenuPositioner align={align} />
    </NavigationMenuPrimitive.Root>
  );
};

export const NavigationMenuList = (
  props: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.List>,
) => {
  const { className, ...rest } = props;

  return (
    <NavigationMenuPrimitive.List
      className={cn(
        'group flex flex-1 list-none items-center justify-center gap-0',
        className,
      )}
      data-slot="navigation-menu-list"
      {...rest}
    />
  );
};

export const NavigationMenuItem = (
  props: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>,
) => {
  const { className, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Item
      className={cn('relative', className)}
      data-slot="navigation-menu-item"
      {...rest}
    />
  );
};

export const navigationMenuTriggerStyle = tv({
  base: 'hover:bg-background-neutral-subtle-hovered active:bg-background-neutral-subtle-pressed data-open:active:bg-background-selected-pressed focus:bg-background-neutral-subtle-hovered data-open:hover:bg-background-selected-hovered data-open:focus:bg-background-selected-hovered data-open:bg-background-selected focus-visible:ring-border-focused data-popup-open:bg-surface-sunken data-popup-open:hover:bg-background-neutral-subtle-hovered rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all focus-visible:ring-(length:--ds-border-width-focused) focus-visible:outline-1 disabled:text-text-disabled group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center outline-none disabled:pointer-events-none',
});

export const NavigationMenuTrigger = (
  props: NavigationMenuPrimitive.Trigger.Props,
) => {
  const { className, children, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Trigger
      className={cn(navigationMenuTriggerStyle(), 'group', className)}
      data-slot="navigation-menu-trigger"
      {...rest}
    >
      {children}{' '}
      <ChevronDownIcon
        aria-hidden="true"
        className="relative top-px ms-1 size-3 transition duration-300 group-data-open/navigation-menu-trigger:rotate-180 group-data-popup-open/navigation-menu-trigger:rotate-180"
      />
    </NavigationMenuPrimitive.Trigger>
  );
};

export const NavigationMenuContent = (
  props: NavigationMenuPrimitive.Content.Props,
) => {
  const { className, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Content
      className={cn(
        'data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 group-data-[viewport=false]/navigation-menu:bg-surface-overlay group-data-[viewport=false]/navigation-menu:text-text-default group-data-[viewport=false]/navigation-menu:data-open:animate-in group-data-[viewport=false]/navigation-menu:data-closed:animate-out group-data-[viewport=false]/navigation-menu:data-closed:zoom-out-95 group-data-[viewport=false]/navigation-menu:data-open:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-open:fade-in-0 group-data-[viewport=false]/navigation-menu:data-closed:fade-out-0 group-data-[viewport=false]/navigation-menu:ring-border-default data-ending-style:data-activation-direction=left:translate-x-[50%] data-ending-style:data-activation-direction=right:translate-x-[-50%] data-starting-style:data-activation-direction=left:translate-x-[-50%] data-starting-style:data-activation-direction=right:translate-x-[50%] h-full w-auto p-1 transition-[opacity,transform,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:ring-1 group-data-[viewport=false]/navigation-menu:duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none',
        className,
      )}
      data-slot="navigation-menu-content"
      {...rest}
    />
  );
};

export const NavigationMenuPositioner = (
  props: NavigationMenuPrimitive.Positioner.Props,
) => {
  const {
    className,
    side = 'bottom',
    sideOffset = 8,
    align = 'start',
    alignOffset = 0,
    ...rest
  } = props;
  // The panels open in a portal on `body`, out of reach of a `dir` set around
  // the menu, and Base UI writes none on them: a right-to-left
  // DirectionProvider, which already turns the arrow keys and the alignment,
  // turns the panels' layout too. Without one they keep the document's.
  const direction = useDirection();

  return (
    <NavigationMenuPrimitive.Portal>
      <NavigationMenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        className={cn(
          'isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] data-instant:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0',
          className,
        )}
        dir={direction === 'rtl' ? 'rtl' : undefined}
        side={side}
        sideOffset={sideOffset}
        {...rest}
      >
        <NavigationMenuPrimitive.Popup className="bg-surface-overlay text-text-default ring-border-default data-[ending-style]:easing-[ease] xs:w-(--popup-width) relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-lg shadow ring-1 transition-[opacity,transform,width,height,scale,translate] duration-[0.35s] ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:scale-90 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-90 data-starting-style:opacity-0">
          <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden" />
        </NavigationMenuPrimitive.Popup>
      </NavigationMenuPrimitive.Positioner>
    </NavigationMenuPrimitive.Portal>
  );
};

export const NavigationMenuLink = (
  props: Omit<NavigationMenuPrimitive.Link.Props, 'closeOnClick'> & {
    /**
     * Close the open panel when the link is clicked. Base UI's own default
     * is `false`, which leaves the panel over the next page once links route
     * on the client.
     *
     * @default true
     */
    closeOnClick?: boolean;
  },
) => {
  const { className, closeOnClick = true, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Link
      className={cn(
        "data-active:active:bg-background-selected-pressed active:bg-background-neutral-subtle-pressed data-active:focus:bg-background-selected-hovered data-active:hover:bg-background-selected-hovered data-active:bg-background-selected focus-visible:ring-border-focused hover:bg-background-neutral-subtle-hovered focus:bg-background-neutral-subtle-hovered flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none focus-visible:ring-(length:--ds-border-width-focused) focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      closeOnClick={closeOnClick}
      data-slot="navigation-menu-link"
      {...rest}
    />
  );
};

export const NavigationMenuIndicator = (
  props: React.ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>,
) => {
  const { className, ...rest } = props;

  return (
    <NavigationMenuPrimitive.Icon
      className={cn(
        'data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-1 flex h-1.5 items-end justify-center overflow-hidden',
        className,
      )}
      data-slot="navigation-menu-indicator"
      {...rest}
    >
      <div className="bg-border-default shadow-overlay relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm" />
    </NavigationMenuPrimitive.Icon>
  );
};
