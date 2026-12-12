"use client"

import * as React from "react"
import { Toaster as SonnerToaster, toast } from "sonner"
import { CircleCheck, CircleAlert, Info, TriangleAlert, Loader2 } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * Sonner — очередь тостов на библиотеке `sonner`.
 *
 * Отличие от `toast.tsx` (Radix Toast): sonner не требует размечать очередь
 * вручную — вызвал `toast(...)` в любом месте, и уведомление появилось.
 * Нужен `use client` и один <Toaster /> рядом с корнем приложения.
 *
 *   // app/layout.tsx (Next) или main.tsx (Vite)
 *   <Toaster />
 *
 *   // где угодно в коде
 *   toast.success("Сохранено", { description: "Изменения применены" })
 *
 * Тема — «system» по умолчанию (повторяет класс .dark на <html>).
 * Ставится через `theme`, чтобы не тянуть next-themes.
 */
type ToasterProps = React.ComponentProps<typeof SonnerToaster>

function Toaster({ className, toastOptions, ...props }: ToasterProps) {
  return (
    <SonnerToaster
      // data-slot не годится: sonner собирает атрибуты <ol> сам и чужие data-* теряет.
      // Опознавательный класс — "toaster"; проверить можно по data-sonner-toaster.
      className={cn("toaster group", className)}
      // Иконки в цветах статуса — как в Alert/Badge, чтобы язык был один
      icons={{
        success: <CircleCheck className="size-4 text-success" />,
        error: <CircleAlert className="size-4 text-destructive" />,
        warning: <TriangleAlert className="size-4 text-warning" />,
        info: <Info className="size-4 text-info" />,
        loading: <Loader2 className="size-4 animate-spin" />,
      }}
      toastOptions={{
        // Поверхность и радиус — те же, что у dialog/select/dropdown
        classNames: {
          toast: cn(
            "group toast",
            "rounded-[var(--radius-card,var(--radius-item))]",
            "border-border bg-[var(--surface-container)] text-foreground shadow-lg",
          ),
          title: "text-sm font-bold",
          description: "text-sm text-muted-foreground",
          actionButton: "rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground",
          cancelButton: "rounded-full bg-secondary px-3 text-xs font-medium text-secondary-foreground",
          closeButton: "border-border bg-[var(--surface-container)] text-muted-foreground",
        },
        ...toastOptions,
        // motion не отключаем: sonner сам уважает prefers-reduced-motion
      }}
      {...props}
    />
  )
}

export { Toaster, toast }
