"use client"

import * as React from "react"
import * as ToastPrimitive from "@radix-ui/react-toast"
import { X } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Toast — уведомление на Radix Toast.
 * Роли live-region соблюдены (Radix выставляет aria-live сам).
 * Свайп для закрытия — на тач-устройствах, Esc — с клавиатуры.
 * Использование:
 *   <ToastProvider><MyToast /><ToastViewport /></ToastProvider>
 */
const ToastProvider = ToastPrimitive.Provider

function ToastViewport({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Viewport>) {
  return (
    <ToastPrimitive.Viewport
      data-slot="toast-viewport"
      className={cn(
        "fixed right-0 bottom-0 z-50 flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:max-w-sm",
        className,
      )}
      {...props}
    />
  )
}

const toastVariants = cva(
  [
    "group pointer-events-auto relative flex w-full items-center justify-between gap-3 overflow-hidden",
    "rounded-[var(--radius-card,var(--radius-item))] border border-border p-4 pr-10",
    "data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none",
    "data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)]",
    // Тост выезжает снизу за base (200 мс): его читают, а не отслеживают.
    // Уходит быстрее — интерфейс не должен ждать уведомление.
    "data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-4 data-[state=open]:fade-in-0",
    "data-[state=open]:duration-[var(--motion-base)] data-[state=open]:ease-[var(--ease-brand)]",
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-bottom-2",
    "data-[state=closed]:duration-[var(--motion-fast)]",
    "motion-reduce:animate-none",
  ],
  {
    variants: {
      variant: {
        default: "border-border bg-[var(--surface-container)] text-foreground",
        success: "border-transparent bg-success/15 text-success",
        warning: "border-transparent bg-warning/15 text-warning",
        destructive: "border-transparent bg-destructive/15 text-destructive",
        info: "border-transparent bg-info/15 text-info",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

function Toast({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof ToastPrimitive.Root> & VariantProps<typeof toastVariants>) {
  return <ToastPrimitive.Root data-slot="toast" className={cn(toastVariants({ variant }), className)} {...props} />
}

function ToastAction({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Action>) {
  return (
    <ToastPrimitive.Action
      data-slot="toast-action"
      className={cn(
        "inline-flex h-8 shrink-0 items-center justify-center rounded-full px-3 text-base font-bold",
        "bg-primary text-primary-foreground outline-none hover:opacity-90 active:bg-[color-mix(in_oklab,var(--primary)_88%,black)] active:opacity-100",
        "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        className,
      )}
      {...props}
    />
  )
}

function ToastClose({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Close>) {
  return (
    <ToastPrimitive.Close
      data-slot="toast-close"
      className={cn(
        "absolute top-3 right-3 rounded-full p-1 opacity-60 transition-opacity",
        "hover:opacity-100 active:opacity-80 focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none",
        "[&_svg]:size-4",
        className,
      )}
      {...props}
    >
      <X />
    </ToastPrimitive.Close>
  )
}

function ToastTitle({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Title>) {
  return <ToastPrimitive.Title data-slot="toast-title" className={cn("text-base font-bold", className)} {...props} />
}

function ToastDescription({ className, ...props }: React.ComponentProps<typeof ToastPrimitive.Description>) {
  return (
    <ToastPrimitive.Description
      data-slot="toast-description"
      className={cn("text-base opacity-80", className)}
      {...props}
    />
  )
}

type ToastProps = React.ComponentProps<typeof Toast>

/**
 * Элемент очереди. Radix Root принимает id?: string, поэтому свой
 * числовой ключ очереди храним в toastKey — конфликта типов нет.
 */
type ToastInput = Omit<ToastProps, "id" | "title"> & {
  /** Заголовок уведомления (рендерится в ToastTitle). */
  title?: React.ReactNode
  /** Текст уведомления (рендерится в ToastDescription). */
  description?: React.ReactNode
}

type ToastItem = ToastInput & { toastKey: number }

/** Минимальный хук-очередь: show({ title, description, variant }). */
function useToast() {
  const [toasts, setToasts] = React.useState<ToastItem[]>([])
  const idRef = React.useRef(0)

  const show = React.useCallback((props: ToastInput) => {
    idRef.current += 1
    const toastKey = idRef.current
    setToasts((prev) => [...prev, { ...props, toastKey }])
    return toastKey
  }, [])

  const dismiss = React.useCallback((toastKey?: number) => {
    setToasts((prev) => (toastKey === undefined ? [] : prev.filter((t) => t.toastKey !== toastKey)))
  }, [])

  return { toasts, show, dismiss }
}

export {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  toastVariants,
  useToast,
}
