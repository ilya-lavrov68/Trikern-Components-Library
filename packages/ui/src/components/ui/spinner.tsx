import * as React from "react"
import { LoaderIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"

/**
 * Spinner — индикатор загрузки.
 *
 *   <Spinner />           одиночный
 *   <Spinner label="Сохраняем" />   с текстом
 *
 * Отличие от Skeleton: Skeleton показывает будущую вёрстку, Spinner —
 * что работа идёт, но формы результата ещё нет. Для действий длиннее
 * 1–2 секунд лучше Progress: он говорит, сколько осталось.
 *
 * Анимация крутится через motion-safe — при prefers-reduced-motion
 * вращение отключается, остаётся статичная иконка.
 * role="status" объявляет состояние скринридеру без перехвата фокуса.
 */
function Spinner({
  className,
  size = "md",
  label,
  ...props
}: React.ComponentProps<"span"> & { size?: "sm" | "md" | "lg"; label?: string }) {
  const dims = { sm: "size-3.5", md: "size-5", lg: "size-7" }[size]
  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label={label ?? "Загрузка"}
      className={cn("inline-flex items-center gap-2 text-muted-foreground", className)}
      {...props}
    >
      <LoaderIcon className={cn(dims, "motion-safe:animate-spin")} aria-hidden />
      {label && <span className="text-base">{label}</span>}
    </span>
  )
}

export { Spinner }
