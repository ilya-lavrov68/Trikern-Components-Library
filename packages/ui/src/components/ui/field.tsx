"use client"

import * as React from "react"

import { cn } from "../../lib/utils"
import { Label } from "./label"

interface FieldProps {
  label?: React.ReactNode
  helperText?: React.ReactNode
  error?: React.ReactNode
  required?: boolean
  className?: string
  /**
   * Лимит символов. Показывает счётчик и предупреждает, когда до предела
   * осталось меньше 10%. Счётчик считает по значению контрола, поэтому
   * Field знает только про `maxLength` — контрол должен его поддержать.
   */
  maxLength?: number
  /** Иконка или знак перед полем: валюта, единица, поиск. */
  prefix?: React.ReactNode
  /** Пояснение после поля: «м», «%», клавиша. */
  suffix?: React.ReactNode
  children: React.ReactElement<{
    id?: string
    "aria-invalid"?: boolean
    "aria-describedby"?: string
    value?: unknown
    defaultValue?: unknown
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  }>
}

/**
 * Field — Label + контрол + helper/ошибка + счётчик.
 *
 * Чем отличается от shadcn: Field здесь не обёртка, а микро-форма. Он держит
 * то, что в каждом проекте пишут заново:
 *
 *   связи        label → htmlFor, ошибка → role="alert" и aria-describedby
 *   счётчик      считает символы и краснеет на подходе к лимиту
 *   prefix/suffix рамка одна, элементы внутри неё
 *
 * Ошибка показывается мгновенно: это факт о вводе, а не анимация.
 * Helper остаётся статичным и меняется на ошибку, а не соседствует с ней —
 * две строки мелкого текста под полем читаются хуже одной.
 */
function Field({
  label,
  helperText,
  error,
  required,
  className,
  maxLength,
  prefix,
  suffix,
  children,
}: FieldProps) {
  const generatedId = React.useId()
  const id = children.props.id ?? generatedId
  const descId = `${id}-desc`
  const counterId = `${id}-counter`
  const hasDesc = Boolean(error || helperText)

  // Значение контролируем, если задан maxLength: без него счётчик не о чем.
  const [length, setLength] = React.useState(() => {
    const initial = children.props.value ?? children.props.defaultValue
    return typeof initial === "string" ? initial.length : 0
  })

  const decorated = prefix != null || suffix != null

  const control = React.cloneElement(children, {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [hasDesc ? descId : null, maxLength ? counterId : null]
      .filter(Boolean)
      .join(" ") || undefined,
    ...(maxLength
      ? {
          maxLength,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            setLength(e.target.value.length)
            children.props.onChange?.(e)
          },
        }
      : null),
  })

  const nearLimit = Boolean(maxLength && length >= maxLength * 0.9)

  return (
    <div data-slot="field" className={cn("grid gap-1.5", className)}>
      {label && (
        <Label htmlFor={id}>
          {label}
          {required && (
            <span className="text-destructive" aria-hidden>
              {"*"}
            </span>
          )}
        </Label>
      )}

      {decorated ? (
        // Рамку держит обёртка, а не контрол: иначе префикс и поле дают
        // двойную границу, и при фокусе подсвечивается только половина.
        <div
          className={cn(
            "flex items-center gap-2 rounded-[var(--radius-input)] border border-input bg-card px-3",
            "transition-[border-color,outline-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
            "focus-within:border-ring focus-within:ring-(length:--focus-ring-width) focus-within:ring-(--focus-ring-color)",
            error && "border-destructive",
            "group/decorated",
          )}
        >
          {prefix != null && (
            <span className="shrink-0 text-small text-muted-foreground" aria-hidden>
              {prefix}
            </span>
          )}
          <div className="min-w-0 flex-1 [&_input]:rounded-none [&_input]:border-0 [&_input]:bg-transparent [&_input]:px-0 [&_input]:shadow-none [&_input]:ring-0 [&_input]:focus-visible:ring-0 [&_textarea]:rounded-none [&_textarea]:border-0 [&_textarea]:bg-transparent [&_textarea]:px-0 [&_textarea]:focus-visible:ring-0">
            {control}
          </div>
          {suffix != null && (
            <span className="shrink-0 text-small text-muted-foreground" aria-hidden>
              {suffix}
            </span>
          )}
        </div>
      ) : (
        control
      )}

      {(hasDesc || maxLength) && (
        <div className="flex items-start justify-between gap-3">
          {hasDesc && (
            <p
              id={descId}
              className={cn("text-micro", error ? "text-destructive" : "text-muted-foreground")}
              role={error ? "alert" : undefined}
            >
              {error ?? helperText}
            </p>
          )}
          {maxLength && (
            <span
              id={counterId}
              className={cn(
                "ml-auto shrink-0 font-mono text-micro tabular-nums transition-colors duration-[var(--motion-fast)]",
                nearLimit ? "text-warning" : "text-muted-foreground",
              )}
              aria-live="polite"
            >
              {length}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export { Field }
