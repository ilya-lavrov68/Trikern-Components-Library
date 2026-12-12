"use client"

import * as React from "react"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { CalendarDays } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

/**
 * DatePicker — выбор одной даты в поле с календарём.
 *
 *   <DatePicker value={date} onChange={setDate} placeholder="Дата публикации" />
 *
 * Поле показывает выбранную дату коротко (12 дек 2025), календарь — при
 * клике. Так пользователь видит контекст и не листает месяцы на форме.
 *
 * Для интервала используйте DateRangePicker: две даты в одном календаре
 * (mode="range") показывают границы наглядно.
 *
 * Формат вывода — date-fns с локалью ru. Если дата идёт в API, отправляйте
 * ISO (YYYY-MM-DD), а не локализованную строку.
 */
interface DatePickerProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
  disabled?: boolean
  fromDate?: Date
  toDate?: Date
}

function DatePicker({
  value,
  onChange,
  placeholder = "Выберите дату",
  className,
  disabled,
  fromDate,
  toDate,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn("w-full justify-start gap-2 font-normal", !value && "text-muted-foreground", className)}
        >
          <CalendarDays className="size-4 shrink-0" aria-hidden />
          {value ? format(value, "d MMM yyyy", { locale: ru }) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={value}
          defaultMonth={value}
          onSelect={(date) => {
            onChange?.(date)
            setOpen(false)
          }}
          disabled={[
            ...(fromDate ? [{ before: fromDate }] : []),
            ...(toDate ? [{ after: toDate }] : []),
          ]}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  )
}

/** DateRangePicker — интервал «с … по …» в одном календаре. */
interface DateRangePickerProps {
  value?: { from: Date | undefined; to?: Date | undefined }
  onChange?: (range: { from: Date | undefined; to?: Date | undefined } | undefined) => void
  placeholder?: string
  className?: string
  disabled?: boolean
}

function DateRangePicker({
  value,
  onChange,
  placeholder = "Выберите период",
  className,
  disabled,
}: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false)
  const label =
    value?.from && value?.to
      ? `${format(value.from, "d MMM", { locale: ru })} — ${format(value.to, "d MMM yyyy", { locale: ru })}`
      : value?.from
        ? format(value.from, "d MMM yyyy", { locale: ru })
        : placeholder

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          disabled={disabled}
          className={cn("w-full justify-start gap-2 font-normal", !value?.from && "text-muted-foreground", className)}
        >
          <CalendarDays className="size-4 shrink-0" aria-hidden />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          selected={value?.from ? (value as { from: Date; to?: Date }) : undefined}
          defaultMonth={value?.from}
          onSelect={onChange}
          numberOfMonths={2}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }
export type { DatePickerProps, DateRangePickerProps }
