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
 * Поверхность — стекло: уведомление висит над контентом, и размытие
 * показывает, что под ним что-то есть, не перекрывая это полностью.
 * Кромка — внутренняя подсветка 1px, без линии и без тени.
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
        // sonner рисует радиус, границу и тень из своих CSS-переменных,
        // поэтому недостаточно classNames: --border-radius и --shadow
        // перебивают классы утилит. Тень обнуляем здесь же — иначе
        // возвращается дефолтная rgba(0,0,0,0.1) 4px 12px, которую
        // запрещают правила системы.
        style: {
          "--border-radius": "var(--radius-panel)",
          "--border-width": "0px",
          "--shadow": "none",
          background: "transparent",
        } as React.CSSProperties,
        classNames: {
          // sonner задаёт border и box-shadow литералами в своей таблице,
          // не через переменные, — переменные ниже их не перебивают.
          // !border-0 и !shadow-none — единственный способ, иначе
          // возвращается rgba(0,0,0,0.1) 4px 12px и серая рамка.
          toast: cn("group toast", "surface-glass-soft", "!border-0 !shadow-none", "text-foreground"),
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
