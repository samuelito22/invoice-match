'use client';

import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from 'lucide-react';
import type React from 'react';
import { useEffect, useRef } from 'react';
import {
  type ChevronProps,
  type DayButton,
  type DayButtonProps,
  DayPicker,
  getDefaultClassNames,
  type Locale,
  type RootProps,
  useDayPicker,
  type WeekNumberProps,
} from 'react-day-picker';

import { cn } from '@/shared/lib/utils';
import { Button, buttonVariants } from '@/shared/ui/button';

export const Calendar = (
  props: React.ComponentProps<typeof DayPicker> & {
    /** The variant of the previous and next month buttons. */
    buttonVariant?: React.ComponentProps<typeof Button>['variant'];
  },
) => {
  const {
    className,
    classNames,
    showOutsideDays = true,
    captionLayout = 'label',
    buttonVariant = 'ghost',
    locale,
    formatters,
    components,
    ...rest
  } = props;
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      captionLayout={captionLayout}
      className={cn(
        'group/calendar bg-surface p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent',
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className,
      )}
      classNames={{
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          'size-(--cell-size) select-none p-0 aria-disabled:text-text-disabled',
          defaultClassNames.button_next,
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          'size-(--cell-size) select-none p-0 aria-disabled:text-text-disabled',
          defaultClassNames.button_previous,
        ),
        caption_label: cn(
          'select-none font-medium',
          captionLayout === 'label'
            ? 'text-sm'
            : 'h-6 pe-1 ps-1.5 flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-icon-subtle',
          defaultClassNames.caption_label,
        ),
        day: cn(
          'group/day relative aspect-square h-full w-full select-none rounded-(--cell-radius) p-0 text-center [&:last-child[data-selected=true]_button]:rounded-e-(--cell-radius)',
          rest.showWeekNumber
            ? '[&:nth-child(2)[data-selected=true]_button]:rounded-s-(--cell-radius)'
            : '[&:first-child[data-selected=true]_button]:rounded-s-(--cell-radius)',
          defaultClassNames.day,
        ),
        disabled: cn('text-text-disabled', defaultClassNames.disabled),
        dropdown: cn(
          'absolute inset-0 bg-surface-overlay opacity-0',
          defaultClassNames.dropdown,
        ),
        dropdown_root: cn(
          'has-focus:border-border-focused border-border-input has-focus:ring-border-focused border-line has-focus:ring-(length:--ds-border-width-focused) relative rounded-(--cell-radius)',
          defaultClassNames.dropdown_root,
        ),
        dropdowns: cn(
          'flex h-(--cell-size) w-full items-center justify-center gap-1.5 font-medium text-sm',
          defaultClassNames.dropdowns,
        ),
        hidden: cn('invisible', defaultClassNames.hidden),
        month: cn('flex w-full flex-col gap-4', defaultClassNames.month),
        month_caption: cn(
          'flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)',
          defaultClassNames.month_caption,
        ),
        month_grid: cn('w-full border-collapse', defaultClassNames.month_grid),
        months: cn(
          'relative flex flex-col gap-4 md:flex-row',
          defaultClassNames.months,
        ),
        nav: cn(
          'absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1',
          defaultClassNames.nav,
        ),
        outside: cn(
          'text-text-subtle aria-selected:text-text-subtle',
          defaultClassNames.outside,
        ),
        range_end: cn(
          'relative isolate z-0 rounded-e-(--cell-radius) bg-background-selected after:absolute after:inset-y-0 after:start-0 after:w-4 after:bg-background-selected',
          defaultClassNames.range_end,
        ),
        range_middle: cn('rounded-none', defaultClassNames.range_middle),
        range_start: cn(
          'relative isolate z-0 rounded-s-(--cell-radius) bg-background-selected after:absolute after:inset-y-0 after:end-0 after:w-4 after:bg-background-selected',
          defaultClassNames.range_start,
        ),
        root: cn('w-fit', defaultClassNames.root),
        today: cn(
          'rounded-(--cell-radius) bg-background-selected text-text-default data-[selected=true]:rounded-none',
          defaultClassNames.today,
        ),
        week: cn('mt-2 flex w-full', defaultClassNames.week),
        week_number: cn(
          'select-none text-[0.8rem] text-text-subtle',
          defaultClassNames.week_number,
        ),
        week_number_header: cn(
          'w-(--cell-size) select-none',
          defaultClassNames.week_number_header,
        ),
        weekday: cn(
          'flex-1 select-none rounded-(--cell-radius) font-normal text-[0.8rem] text-text-subtle',
          defaultClassNames.weekday,
        ),
        weekdays: cn('flex', defaultClassNames.weekdays),
        ...classNames,
      }}
      components={{
        Chevron: CalendarChevron,
        DayButton: CalendarLocaleDayButton,
        Root: CalendarRoot,
        WeekNumber: CalendarWeekNumber,
        ...components,
      }}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: 'short' }),
        ...formatters,
      }}
      locale={locale}
      showOutsideDays={showOutsideDays}
      {...rest}
    />
  );
};

const CalendarChevron = (props: ChevronProps) => {
  const { className, orientation, ...rest } = props;

  if (orientation === 'left') {
    return (
      <ChevronLeftIcon
        aria-hidden="true"
        className={cn('size-4', className)}
        {...rest}
      />
    );
  }

  if (orientation === 'right') {
    return (
      <ChevronRightIcon
        aria-hidden="true"
        className={cn('size-4', className)}
        {...rest}
      />
    );
  }

  return (
    <ChevronDownIcon
      aria-hidden="true"
      className={cn('size-4', className)}
      {...rest}
    />
  );
};

/** Hands the calendar's own locale to each day button. */
const CalendarLocaleDayButton = (props: DayButtonProps) => {
  const { dayPickerProps } = useDayPicker();

  return <CalendarDayButton locale={dayPickerProps.locale} {...props} />;
};

const CalendarRoot = (props: RootProps) => {
  const { className, rootRef, role, ...rest } = props;
  // DayPicker puts the calendar's `aria-label` on this plain div, where a
  // name isn't announced without a role: a named calendar is a group unless
  // `role` says otherwise.
  const named =
    rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;

  return (
    <div
      className={cn(className)}
      data-slot="calendar"
      ref={rootRef}
      role={role ?? (named ? 'group' : undefined)}
      {...rest}
    />
  );
};

const CalendarWeekNumber = (props: WeekNumberProps) => {
  const { children, ...rest } = props;

  return (
    <td {...rest}>
      <div className="flex size-(--cell-size) items-center justify-center text-center">
        {children}
      </div>
    </td>
  );
};

export const CalendarDayButton = (
  props: React.ComponentProps<typeof DayButton> & {
    /** The locale the day's date is read in. */
    locale?: Partial<Locale>;
  },
) => {
  const { className, day, modifiers, locale, ...rest } = props;
  const defaultClassNames = getDefaultClassNames();
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus();
    }
  }, [modifiers.focused]);

  return (
    <Button
      className={cn(
        'data-[range-end=true]:hover:bg-background-selected-bold-hovered data-[range-start=true]:hover:bg-background-selected-bold-hovered data-[range-middle=true]:hover:bg-background-selected-hovered data-[selected-single=true]:hover:bg-background-brand-bold-hovered data-[range-end=true]:active:bg-background-selected-bold-pressed data-[range-start=true]:active:bg-background-selected-bold-pressed data-[range-middle=true]:active:bg-background-selected-pressed data-[selected-single=true]:active:bg-background-brand-bold-pressed data-[range-end=true]:bg-background-selected-bold data-[range-middle=true]:bg-background-selected data-[range-start=true]:bg-background-selected-bold data-[selected-single=true]:bg-background-brand-bold data-[range-end=true]:text-text-inverse data-[range-middle=true]:text-text-selected data-[range-start=true]:text-text-inverse data-[selected-single=true]:text-text-inverse group-data-[focused=true]/day:border-border-focused group-data-[focused=true]/day:ring-border-focused relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-(length:--ds-border-width-focused) data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-e-(--cell-radius) data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-s-(--cell-radius) [&>span]:text-xs [&>span]:opacity-70',
        defaultClassNames.day,
        className,
      )}
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      data-range-start={modifiers.range_start}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      ref={ref}
      size="icon-md"
      variant="ghost"
      {...rest}
    />
  );
};
