"use client"

import * as React from "react"
import { AltArrowRightIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"

/**
 * Trace — пошаговая трассировка работы (что делал агент или процесс).
 *
 *   <Trace defaultOpen>
 *     <TraceHeader>Выполнено 4 шага</TraceHeader>
 *     <TraceStep status="done" title="Поиск в документации" duration="1.2 с" />
 *     <TraceStep status="error" title="Запрос к API" detail="429 Too Many Requests" />
 *   </Trace>
 *
 * Зачем раскрываемый: пользователю нужен итог, а детали — чтобы понять,
 * где всё встало. Разворачивание сохраняет оба уровня без ухода на
 * другую страницу.
 *
 * Требование: статус шага показывайте не только цветом, но и текстом или
 * иконкой — иначе пользователь с нарушением цветовосприятия ничего не
 * увидит.
 */
const TraceContext = React.createContext<{ open: boolean; toggle: () => void } | null>(null)

function Trace({
  className,
  defaultOpen = false,
  children,
  ...props
}: React.ComponentProps<"div"> & { defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen)
  const toggle = React.useCallback(() => setOpen((v) => !v), [])

  return (
    <TraceContext.Provider value={{ open, toggle }}>
      <div data-slot="trace" className={cn("rounded-[var(--radius-card)] border border-border", className)} {...props}>
        {children}
      </div>
    </TraceContext.Provider>
  )
}

function TraceHeader({ className, children, ...props }: React.ComponentProps<"button">) {
  const ctx = React.useContext(TraceContext)
  return (
    <button
      type="button"
      onClick={ctx?.toggle}
      aria-expanded={ctx?.open}
      className={cn(
        "flex w-full items-center gap-2 px-3 py-2 text-left text-base font-medium",
        "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none",
        className,
      )}
      {...props}
    >
      <AltArrowRightIcon
        className={cn(
          "size-3.5 shrink-0 transition-transform duration-[var(--motion-base)] ease-[var(--ease-brand)]",
          "motion-reduce:transition-none",
          ctx?.open && "rotate-90",
        )}
        aria-hidden
      />
      {children}
    </button>
  )
}

const stepStyles = {
  done: { label: "Готово", color: "text-success" },
  running: { label: "Выполняется", color: "text-muted-foreground" },
  error: { label: "Ошибка", color: "text-destructive" },
  pending: { label: "Ожидает", color: "text-muted-foreground" },
} as const

function TraceStep({
  className,
  status = "done",
  title,
  detail,
  duration,
  ...props
}: React.ComponentProps<"div"> & {
  status?: keyof typeof stepStyles
  title: string
  detail?: string
  duration?: string
}) {
  const ctx = React.useContext(TraceContext)
  if (!ctx?.open) return null
  const style = stepStyles[status]

  return (
    <div data-slot="trace-step" className={cn("flex items-start border-t border-border px-3 py-2 text-base", className)} {...props}>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="min-w-0 flex-1">{title}</span>
          <span className={cn("shrink-0 text-micro font-medium", style.color)}>{style.label}</span>
          {duration && <span className="shrink-0 text-micro text-muted-foreground">{duration}</span>}
        </span>
        {detail && <span className="font-mono text-micro break-words text-muted-foreground">{detail}</span>}
      </span>
    </div>
  )
}

export { Trace, TraceHeader, TraceStep }
