"use client"

import * as React from "react"
import { AltArrowDownIcon, AltArrowLeftIcon, AltArrowRightIcon } from "@solar-icons/react/linear"
import { DayPicker, getDefaultClassNames } from "react-day-picker"
import { ru } from "react-day-picker/locale"

import { cn } from "../../lib/utils"
import { buttonVariants } from "./button"

/**
 * Calendar — календарь на react-day-picker.
 *
 *   <Calendar mode="single" selected={date} onSelect={setDate} locale={ru} />
 *   <Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} />
 *
 * Режимы: single (дата), multiple (несколько), range (интервал —
 * бронирование, отчёты). Навигация с клавиатуры: стрелки, PageUp/Down по
 * месяцам, Home/End по краям недели — её делает react-day-picker.
 *
 * Локаль по умолчанию — 'ru' из react-day-picker/locale (первый день недели
 * понедельник); другая передаётся пропом locale. `ru` реэкспортируется,
 * чтобы не тянуть локаль из второго пакета вручную.
 *
 * Праздники, выходные и недоступные даты — через modifiers + disabled,
 * а не через CSS: скринридер должен знать, что дата недоступна.
 */
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  locale = ru,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const defaultClassNames = getDefaultClassNames()

  return (
    <DayPicker
      // Локаль по умолчанию русская: Витрина и DatePicker говорят по-русски,
      // и английские «December/Su Mo Tu» в календаре рядом с «12 дек. 2025»
      // читались как недоделка. Переопределяется пропом locale.
      locale={locale}
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn("relative flex flex-col gap-4 sm:flex-row", defaultClassNames.months),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
        button_previous: cn(
          buttonVariants({ variant: "ghost" }),
          "size-7 p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: "ghost" }),
          "size-7 p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next,
        ),
        month_caption: cn("flex h-7 w-full items-center justify-center", defaultClassNames.month_caption),
        caption_label: cn("text-base font-medium select-none", defaultClassNames.caption_label),
        table: "w-full border-collapse",
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn("flex-1 rounded-[var(--radius-item)] text-micro font-normal text-muted-foreground select-none", defaultClassNames.weekday),
        week: cn("mt-1 flex w-full", defaultClassNames.week),
        day: cn(
          "group/day relative aspect-square h-full w-full p-0 text-center select-none",
          "[&:first-child[data-selected=true]_button]:rounded-l-[var(--radius-item)]",
          "[&:last-child[data-selected=true]_button]:rounded-r-[var(--radius-item)]",
          defaultClassNames.day,
        ),
        range_start: cn("rounded-l-[var(--radius-item)] bg-accent", defaultClassNames.range_start),
        range_middle: cn("rounded-none", defaultClassNames.range_middle),
        range_end: cn("rounded-r-[var(--radius-item)] bg-accent", defaultClassNames.range_end),
        today: cn("rounded-[var(--radius-item)] bg-accent text-accent-foreground data-[selected=true]:rounded-none", defaultClassNames.today),
        outside: cn("text-muted-foreground aria-selected:text-muted-foreground", defaultClassNames.outside),
        disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: chevronClassName, ...chevronProps }) => {
          if (orientation === "left") return <AltArrowLeftIcon className={cn("size-4", chevronClassName)} {...chevronProps} />
          if (orientation === "right") return <AltArrowRightIcon className={cn("size-4", chevronClassName)} {...chevronProps} />
          return <AltArrowDownIcon className={cn("size-4", chevronClassName)} {...chevronProps} />
        },
        DayButton: ({ className: dayClassName, day, modifiers, ...dayProps }) => (
          <button
            {...dayProps}
            className={cn(
              // Движение дня приходит из buttonVariants: ячейка календаря —
              // это кнопка, отдельной шкалы для сетки не заводим.
              buttonVariants({ variant: "ghost" }),
              "size-7 p-0 font-normal sm:size-9",
              modifiers.selected && "bg-primary text-primary-foreground hover:bg-primary",
              modifiers.today && !modifiers.selected && "bg-accent",
              dayClassName,
            )}
          />
        ),
      }}
      {...props}
    />
  )
}

export { Calendar, ru }
