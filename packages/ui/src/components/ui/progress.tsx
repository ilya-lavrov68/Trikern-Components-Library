"use client"

import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Progress — индикатор выполнения.
 *
 * Два режима:
 *   <Progress value={64} />                  — детерминированный (значение известно);
 *   <Progress value={null} label="Загрузка" /> — неопределённый (анимация бежит).
 *
 * a11y: role="progressbar" + aria-valuenow/min/max. При value={null}
 * aria-valuenow не выставляется — скринридер корректно сообщает «в процессе».
 * Анимация полосы отключается при prefers-reduced-motion.
 */
function Progress({
  className,
  value,
  max = 100,
  label,
  showValue = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** 0…max — прогресс; null/undefined — неопределённое состояние. */
  value?: number | null
  max?: number
  /** Текстовое описание для скринридера (не путать с подписью над полосой). */
  label?: string
  /** Показать процент справа от полосы. */
  showValue?: boolean
}) {
  const indeterminate = value === null || value === undefined
  const clamped = indeterminate ? 0 : Math.min(Math.max(value, 0), max)
  const percent = indeterminate ? 0 : Math.round((clamped / max) * 100)

  return (
    <div className={cn("flex w-full items-center gap-3", className)}>
      <div
        data-slot="progress"
        data-state={indeterminate ? "indeterminate" : "determinate"}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : clamped}
        aria-valuetext={indeterminate ? undefined : `${percent}%`}
        className={cn(
          "relative h-2 w-full overflow-hidden rounded-[var(--radius-pill,9999px)] bg-secondary",
        )}
        {...props}
      >
        <div
          data-slot="progress-indicator"
          className={cn(
            "h-full rounded-[var(--radius-pill,9999px)] bg-primary",
            // Полоса догоняет значение за base: это фоновая обратная связь,
            // а не действие пользователя — instant здесь выглядел бы рвано.
            "transition-[width] duration-[var(--motion-base)] ease-[var(--ease-brand-in-out)]",
            indeterminate && "motion-safe:animate-progress-indeterminate w-1/2",
          )}
          style={indeterminate ? undefined : { width: `${percent}%` }}
        />
      </div>
      {showValue && !indeterminate ? (
        <span className="w-10 shrink-0 text-right text-micro font-medium text-muted-foreground tabular-nums">
          {percent}%
        </span>
      ) : null}
    </div>
  )
}

export { Progress }
