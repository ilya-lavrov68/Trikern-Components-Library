"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { CloseIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"

/**
 * Dialog — модальное окно на Radix.
 *
 *   <Dialog>
 *     <DialogTrigger asChild><Button>Удалить</Button></DialogTrigger>
 *     <DialogContent size="sm" busy={deleting}>
 *       <DialogHeader icon={<Trash2 />}>
 *         <DialogTitle>Удалить проект?</DialogTitle>
 *         <DialogDescription>Восстановить не получится.</DialogDescription>
 *       </DialogHeader>
 *       <DialogFooter>
 *         <DialogClose asChild><Button variant="ghost">Отмена</Button></DialogClose>
 *         <Button variant="destructive" loading={deleting}>Удалить</Button>
 *       </DialogFooter>
 *     </DialogContent>
 *   </Dialog>
 *
 * Esc, клик по фону, focus-trap и возврат фокуса — из Radix.
 * Анимации отключаются при prefers-reduced-motion.
 *
 * Три вещи, которые диалог берёт на себя, чтобы их не повторять в каждом окне:
 *
 *   размеры   sm / md / lg — по типу содержимого, а не max-w-lg на каждом;
 *   прокрутка DialogBody прокручивается, заголовок и действия стоят на месте.
 *             Иначе в длинной форме кнопки уезжают вверх, и «Сохранить»
 *             приходится искать прокруткой;
 *   busy      пока идёт запрос, диалог не закрывается ни по Esc, ни кликом
 *             мимо, ни крестиком. Случайный Esc посреди сохранения — это
 *             потерянная работа, а не «передумал».
 */
const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogPortal = DialogPrimitive.Portal
const DialogClose = DialogPrimitive.Close

const dialogContentVariants = cva(
  [
    "fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col",
    "max-h-[calc(100dvh-2rem)] overflow-hidden",
    "font-ui surface-glass rounded-[var(--radius-panel)] p-6 text-foreground",
    // Появление поверхности: проявление + подъём на 4px. Без масштаба —
    // окно не должно «наезжать» на экран, оно просто появляется сверху.
    "data-[state=open]:animate-in data-[state=open]:fade-in-0",
    "data-[state=open]:slide-in-from-bottom-1 data-[state=open]:duration-[var(--motion-base)]",
    "data-[state=open]:ease-[var(--ease-brand)]",
    // Уход короче прихода: задержка на закрытии читается как тормоз.
    "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
    "data-[state=closed]:duration-[var(--motion-fast)] data-[state=closed]:ease-[var(--ease-brand-in-out)]",
    "motion-reduce:animate-none",
    // Разделители появляются только когда тело прокручивается — короткому
    // диалогу рамки ни к чему. Без них содержимое обрезается прямо под
    // описанием и читается как обрезанный элемент, а не как прокрутка.
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-header]]:border-b",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-header]]:border-border",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-header]]:pb-4",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-footer]]:border-t",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-footer]]:border-border",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-footer]]:mt-0",
    "has-[[data-slot=dialog-body]]:[&>[data-slot=dialog-footer]]:pt-4",
  ],
  {
    variants: {
      size: {
        sm: "max-w-md",
        md: "max-w-xl",
        lg: "max-w-3xl",
      },
    },
    defaultVariants: { size: "md" },
  },
)

function DialogOverlay({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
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

function DialogContent({
  className,
  children,
  showCloseButton = true,
  size,
  busy = false,
  onEscapeKeyDown,
  onPointerDownOutside,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> &
  VariantProps<typeof dialogContentVariants> & {
    showCloseButton?: boolean
    /**
     * Идёт операция: диалог не закрывается ни одним из способов.
     * Крестик в это время скрыт — кнопка, которая молча не работает,
     * хуже, чем её отсутствие.
     */
    busy?: boolean
  }) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        aria-busy={busy || undefined}
        onEscapeKeyDown={(event) => {
          if (busy) event.preventDefault()
          onEscapeKeyDown?.(event)
        }}
        onPointerDownOutside={(event) => {
          if (busy) event.preventDefault()
          onPointerDownOutside?.(event)
        }}
        className={cn(dialogContentVariants({ size }), className)}
        {...props}
      >
        {children}
        {showCloseButton && !busy && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className={cn(
              "absolute top-5 right-5 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground outline-none",
              "transition-[color,background-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
              "hover:bg-accent hover:text-foreground focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
              "disabled:pointer-events-none [&_svg]:size-4",
            )}
          >
            <CloseIcon />
            <span className="sr-only">Закрыть</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

const dialogIconVariants = cva(
  "inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-item)] bg-muted text-muted-foreground [&_svg]:size-5",
  {
    variants: {
      // Сохраняем tone в публичных пропсах, но не дублируем смысл кнопки цветной плашкой.
      tone: {
        default: "",
        info: "",
        success: "",
        warning: "",
        destructive: "",
      },
    },
    defaultVariants: { tone: "default" },
  },
)

type DialogHeaderProps = React.ComponentProps<"div"> &
  Omit<VariantProps<typeof dialogIconVariants>, "tone"> & {
    /** @deprecated Сохранён для совместимости; смысл действия задаёт кнопка, не цвет иконки. */
    tone?: VariantProps<typeof dialogIconVariants>["tone"]
    /** Иконка над заголовком. */
    icon?: React.ReactNode
  }

function DialogHeader({
  className,
  icon,
  tone,
  children,
  ...props
}: DialogHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex shrink-0 flex-col items-start gap-3 pr-9", className)}
      {...props}
    >
      {icon ? (
        <span data-slot="dialog-icon" className={dialogIconVariants({ tone })}>
          {icon}
        </span>
      ) : null}
      {children ? <div className="flex w-full flex-col gap-1.5">{children}</div> : null}
    </div>
  )
}

function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      // Прокручивается только содержимое; шапка и действия стоят.
      //
      // Маска по краям — вместо градиента поверх: обрезанный текст сам
      // показывает, что ниже есть ещё, и при этом не перехватывает клики
      // по полям. Отступы больше зоны затухания, поэтому в состоянии покоя
      // ничего не бледнеет — только то, что уезжает под край.
      className={cn(
        "mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 py-4",
        "[mask-image:linear-gradient(to_bottom,transparent_0,black_10px,black_calc(100%-14px),transparent_100%)]",
        className,
      )}
      {...props}
    />
  )
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("mt-6 flex shrink-0 flex-wrap justify-end gap-2", className)}
      {...props}
    />
  )
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-h3 font-extrabold tracking-tight text-foreground", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-base text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  dialogContentVariants,
  dialogIconVariants,
}
