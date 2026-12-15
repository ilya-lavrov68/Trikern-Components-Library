"use client"

import * as React from "react"
import { Toaster as SonnerToaster, toast } from "sonner"
import { CheckCircleIcon, DangerCircleIcon, InfoCircleIcon, DangerTriangleIcon, LoaderIcon } from "@solar-icons/react/linear"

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
 *
 * Поверхность — то же стекло, что у меню и поповеров: полупрозрачная
 * заливка, размытие и внутренняя 1px-кромка. Дефолтную внешнюю тень и
 * линию Sonner снимает scoped-правило в styles.css; кромка остаётся.
 * Стекло не используют карточки и поля: там нужна читаемость, а не
 * глубина. Чем реже приём, тем сильнее эффект.
 */
type ToasterProps = React.ComponentProps<typeof SonnerToaster>

/**
 * Настоящая тема страницы. У sonner `theme` по умолчанию — "light", и
 * без пропа он рисует светлые поверхности поверх тёмного сайта — отсюда
 * «светлые» success-уведомления при тёмной теме. Читаем класс на <html>
 * (так тему ставит демо и shadcn) и следим за переключением.
 */
function useDocumentTheme(): "light" | "dark" {
  const [theme, setTheme] = React.useState<"light" | "dark">(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark")
      ? "dark"
      : "light",
  )

  React.useEffect(() => {
    const root = document.documentElement
    const sync = () => setTheme(root.classList.contains("dark") ? "dark" : "light")
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] })
    return () => observer.disconnect()
  }, [])

  return theme
}

function Toaster({ className, toastOptions, theme, ...props }: ToasterProps) {
  const detected = useDocumentTheme()

  return (
    <SonnerToaster
      theme={theme ?? detected}
      // data-slot не годится: sonner собирает атрибуты <ol> сам и чужие data-* теряет.
      // Опознавательный класс — "toaster"; проверить можно по data-sonner-toaster.
      className={cn("toaster group", className)}
      // Иконки в цветах статуса — как в Alert/Badge, чтобы язык был один
      icons={{
        success: <CheckCircleIcon className="size-4 text-success" />,
        error: <DangerCircleIcon className="size-4 text-destructive" />,
        warning: <DangerTriangleIcon className="size-4 text-warning" />,
        info: <InfoCircleIcon className="size-4 text-info" />,
        loading: <LoaderIcon className="size-4 animate-spin motion-reduce:animate-none" />,
      }}
      toastOptions={{
        // Стекло — единственная поверхность библиотеки с размытием.
        // У X уведомление висит над лентой: содержимое под ним размыто,
        // а кромка не нарисована линией — её видно по перепаду светлоты.
        //
        // Радиус sonner читает из CSS-переменной. Его CSS рисует border и
        // drop-shadow литералами, поэтому styles.css задаёт поверх них
        // scoped-правило: прозрачная заливка и та же inset-кромка, что у меню.
        style: {
          "--border-radius": "var(--radius-panel)",
        } as React.CSSProperties,
        classNames: {
          // surface-glass-soft задаёт blur, а scoped-правило в styles.css
          // перебивает селектор Sonner и оставляет только inset-кромку.
          toast: cn("group toast", "surface-glass-soft", "text-foreground"),
          title: "text-base font-bold",
          description: "text-base text-muted-foreground",
          actionButton: "rounded-full bg-primary px-3 text-micro font-bold text-primary-foreground",
          cancelButton: "rounded-full bg-secondary px-3 text-micro font-medium text-secondary-foreground",
          closeButton: "text-muted-foreground",
        },
        ...toastOptions,
        // motion не отключаем: sonner сам уважает prefers-reduced-motion
      }}
      {...props}
    />
  )
}

export { Toaster, toast }
