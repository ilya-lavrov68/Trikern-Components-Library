"use client"

import * as React from "react"
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"
import { buttonVariants } from "./button"

/**
 * AlertDialog — подтверждение необратимого действия.
 *
 *   <AlertDialog>
 *     <AlertDialogTrigger asChild><Button variant="destructive">Удалить</Button></AlertDialogTrigger>
 *     <AlertDialogContent tone="destructive" busy={deleting}>
 *       <AlertDialogHeader>
 *         <AlertDialogTitle>Удалить проект?</AlertDialogTitle>
 *         <AlertDialogDescription>Восстановить не получится.</AlertDialogDescription>
 *       </AlertDialogHeader>
 *       <AlertDialogFooter>
 *         <AlertDialogCancel>Отмена</AlertDialogCancel>
 *         <AlertDialogAction loading={deleting}>Удалить</AlertDialogAction>
 *       </AlertDialogFooter>
 *     </AlertDialogContent>
 *   </AlertDialog>
 *
 * Отличие от Dialog: не закрывается кликом мимо и по Esc, а фокус стартует
 * на «Отмена». Так диалог не теряется случайно, и удаление не подтверждается
 * Enter по инерции.
 *
 * Что подтверждение берёт на себя:
 *
 *   tone     одна полоса вверху окна вместо иконки: у подтверждения она
 *            не украшение, а сигнал степени риска. Красная — необратимо,
 *            жёлтая — с последствиями, синяя — обычное действие.
 *            tone задаёт и вариант кнопки действия: красная полоса при
 *            синей кнопке «Удалить» — это две разные оценки одного риска;
 *   действие глагол, а не «ОК»: кнопка повторяет глагол из заголовка.
 *            Пользователь читает не заголовок, а кнопку — она должна
 *            называть то, что произойдёт;
 *   busy     пока идёт операция, окно не закрывается и по Esc. Клик мимо
 *            и так не работает: это подтверждение, а не форма.
 *
 * Не используйте для неважного: если отмена ничего не стоит, хватит Toast
 * с возможностью «Вернуть».
 */
const AlertDialog = AlertDialogPrimitive.Root
const AlertDialogTrigger = AlertDialogPrimitive.Trigger

/** Тон полосы, чтобы кнопка действия не спорила с ним цветом. */
const AlertDialogToneContext = React.createContext<string | null>(null)

function AlertDialogPortal({ ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
  return <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
}

function AlertDialogOverlay({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-[var(--surface)]/80 backdrop-blur-sm",
        "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:duration-[var(--motion-base)]",
        "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-[var(--motion-fast)]",
        "motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  )
}

/**
 * Полоса по тону. Цвет — единственное, что отличает подтверждение удаления
 * от подтверждения отправки: текст у них часто одинаковый.
 */
const alertDialogContentVariants = cva(
  [
    "fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col",
    "overflow-hidden rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-6 pt-7 font-ui text-foreground",
    // Появление поверхности: без scale — окно не должно «наезжать».
    "data-[state=open]:animate-in data-[state=open]:fade-in-0",
    "data-[state=open]:slide-in-from-bottom-1 data-[state=open]:duration-[var(--motion-base)]",
    "data-[state=open]:ease-[var(--ease-brand)]",
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
    "data-[state=closed]:duration-[var(--motion-fast)] data-[state=closed]:ease-[var(--ease-brand-in-out)]",
    "motion-reduce:animate-none",
    // Полоса: псевдоэлемент вместо отдельного div — не ломает дочерние селекторы.
    "before:absolute before:inset-x-0 before:top-0 before:h-1 before:content-['']",
  ],
  {
    variants: {
      tone: {
        default: "before:bg-border",
        info: "before:bg-info",
        warning: "before:bg-warning",
        destructive: "before:bg-destructive",
      },
    },
    defaultVariants: { tone: "destructive" },
  },
)

function AlertDialogContent({
  className,
  tone,
  busy = false,
  onEscapeKeyDown,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content> &
  VariantProps<typeof alertDialogContentVariants> & {
    /** Идёт операция: окно не закрывается ни одним способом. */
    busy?: boolean
  }) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogToneContext.Provider value={tone ?? "destructive"}>
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        aria-busy={busy || undefined}
        onEscapeKeyDown={(event) => {
          if (busy) event.preventDefault()
          onEscapeKeyDown?.(event)
        }}
        className={cn(alertDialogContentVariants({ tone }), className)}
        {...props}
      />
      </AlertDialogToneContext.Provider>
    </AlertDialogPortal>
  )
}

function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-dialog-header" className={cn("flex flex-col gap-1.5", className)} {...props} />
}

function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn("mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn("text-h3 font-extrabold tracking-tight text-foreground", className)}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn("text-base text-muted-foreground", className)}
      {...props}
    />
  )
}

/** Тон полосы задаёт и вариант кнопки действия: два разных сигнала об одном риске путают. */
const TONE_TO_ACTION: Record<string, "default" | "destructive"> = {
  default: "default",
  info: "default",
  warning: "default",
  destructive: "destructive",
}

function AlertDialogAction({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action> & {
  variant?: "default" | "destructive"
}) {
  // Явно переданный variant главнее: иногда риск и кнопка расходятся намеренно.
  const tone = React.useContext(AlertDialogToneContext)
  const resolved = variant ?? TONE_TO_ACTION[tone ?? "destructive"] ?? "default"
  return (
    <AlertDialogPrimitive.Action
      data-slot="alert-dialog-action"
      className={cn(buttonVariants({ variant: resolved }), className)}
      {...props}
    />
  )
}

function AlertDialogCancel({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return (
    <AlertDialogPrimitive.Cancel
      data-slot="alert-dialog-cancel"
      className={cn(buttonVariants({ variant: "ghost" }), className)}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  alertDialogContentVariants,
}
