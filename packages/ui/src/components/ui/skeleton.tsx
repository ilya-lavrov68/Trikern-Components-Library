import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Skeleton — заглушка на время загрузки.
 *
 * Пульсация мягкая и медленнее остального интерфейса: это фон, а не
 * действие. Резкая вспышка отвлекает от того, что пользователь ждёт.
 * При prefers-reduced-motion остаётся статичная плашка.
 * Для скринридеров контейнер помечается aria-busy, каркас — aria-hidden.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "rounded-[var(--radius-badge,var(--radius-micro))] bg-muted",
        "motion-safe:animate-skeleton-shimmer",
        className,
      )}
      {...props}
    />
  )
}

/** Обёртка с корректной семантикой загрузки. */
function SkeletonGroup({
  className,
  loading = true,
  label = "Загрузка",
  children,
  ...props
}: React.ComponentProps<"div"> & { loading?: boolean; label?: string }) {
  return (
    <div
      data-slot="skeleton-group"
      aria-busy={loading}
      aria-live="polite"
      className={className}
      {...props}
    >
      {loading ? <span className="sr-only">{label}</span> : null}
      {children}
    </div>
  )
}

export { Skeleton, SkeletonGroup }
