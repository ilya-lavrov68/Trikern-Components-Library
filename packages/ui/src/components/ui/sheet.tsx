"use client"

import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { cva, type VariantProps } from "class-variance-authority"
import { CloseIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"

/**
 * Sheet — панель, выезжающая из края экрана.
 *
 *   <Sheet>
 *     <SheetTrigger asChild><Button>Фильтры</Button></SheetTrigger>
 *     <SheetContent side="right" size="default" busy={saving}>
 *       <SheetHeader>
 *         <SheetTitle>Фильтры</SheetTitle>
 *         <SheetDescription>Уточните выборку</SheetDescription>
 *       </SheetHeader>
 *       <SheetBody>…</SheetBody>
 *       <SheetFooter>
 *         <SheetClose asChild><Button variant="ghost">Отмена</Button></SheetClose>
 *         <Button loading={saving}>Применить</Button>
 *       </SheetFooter>
 *     </SheetContent>
 *   </Sheet>
 *
 * Тот же примитив, что у Dialog (Radix Dialog): focus-trap, Esc, клик по
 * фону, возврат фокуса и aria-labelledby — из коробки.
 *
 * Что панель берёт на себя:
 *
 *   скругление   только у внутренней кромки. Панель прижата к краю экрана —
 *                скруглять наружные углы значит рисовать их в пустоте;
 *   прокрутка    SheetBody прокручивается, шапка и действия стоят. В боковой
 *                панели это важнее, чем в диалоге: форма на всю высоту
 *                уносит кнопки за нижний край, и «Сохранить» не найти;
 *   busy         пока идёт запрос, панель не закрывается ни Esc, ни кликом
 *                мимо, ни крестиком;
 *   фокус        при открытии фокус ставится на саму панель, а не в первое
 *                поле: иначе мобильная клавиатура выезжает сразу и закрывает
 *                половину панели, а содержимое прыгает под курсором.
 */
const Sheet = SheetPrimitive.Root
const SheetTrigger = SheetPrimitive.Trigger
const SheetClose = SheetPrimitive.Close
const SheetPortal = SheetPrimitive.Portal

function SheetOverlay({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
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

const sheetVariants = cva(
  [
    "fixed z-50 flex flex-col surface-glass p-6 text-foreground outline-none",
    // Выезд — единственное движение панели. Появление поверхности без scale:
    // масштаб на панели во всю высоту читается как рывок.
    "data-[state=open]:animate-in data-[state=open]:duration-[var(--motion-slow)]",
    "data-[state=open]:ease-[var(--ease-brand)]",
    "data-[state=closed]:animate-out data-[state=closed]:duration-[var(--motion-base)]",
    "data-[state=closed]:ease-[var(--ease-brand-in-out)]",
    "motion-reduce:animate-none",
  ],
  {
    variants: {
      side: {
        right:
          "inset-y-0 right-0 h-full border-l border-border data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
        left: "inset-y-0 left-0 h-full border-r border-border data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
        top: "inset-x-0 top-0 w-full border-b border-border data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top",
        bottom:
          "inset-x-0 bottom-0 w-full border-t border-border data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
      },
      size: {
        // Для боковых — ширина, для верх/низ — высота.
        compact: "",
        default: "",
        wide: "",
        fullscreen: "",
      },
    },
    compoundVariants: [
      { side: "right", size: "compact", className: "w-[min(20rem,100%)] rounded-l-[var(--radius-panel)]" },
      { side: "right", size: "default", className: "w-[min(28rem,100%)] rounded-l-[var(--radius-panel)]" },
      { side: "right", size: "wide", className: "w-[min(42rem,100%)] rounded-l-[var(--radius-panel)]" },
      { side: "right", size: "fullscreen", className: "w-screen border-0" },
      { side: "left", size: "compact", className: "w-[min(20rem,100%)] rounded-r-[var(--radius-panel)]" },
      { side: "left", size: "default", className: "w-[min(28rem,100%)] rounded-r-[var(--radius-panel)]" },
      { side: "left", size: "wide", className: "w-[min(42rem,100%)] rounded-r-[var(--radius-panel)]" },
      { side: "left", size: "fullscreen", className: "w-screen border-0" },
      { side: "top", size: "compact", className: "max-h-[30vh] rounded-b-[var(--radius-panel)]" },
      { side: "top", size: "default", className: "max-h-[60vh] rounded-b-[var(--radius-panel)]" },
      { side: "top", size: "wide", className: "max-h-[85vh] rounded-b-[var(--radius-panel)]" },
      { side: "top", size: "fullscreen", className: "h-screen border-0" },
      { side: "bottom", size: "compact", className: "max-h-[30vh] rounded-t-[var(--radius-panel)]" },
      { side: "bottom", size: "default", className: "max-h-[60vh] rounded-t-[var(--radius-panel)]" },
      { side: "bottom", size: "wide", className: "max-h-[85vh] rounded-t-[var(--radius-panel)]" },
      { side: "bottom", size: "fullscreen", className: "h-screen border-0" },
    ],
    defaultVariants: {
      side: "right",
      size: "default",
    },
  },
)

function SheetContent({
  className,
  children,
  side = "right",
  size,
  showCloseButton = true,
  busy = false,
  overlayClassName,
  onOpenAutoFocus,
  onEscapeKeyDown,
  onPointerDownOutside,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> &
  VariantProps<typeof sheetVariants> & {
    showCloseButton?: boolean
    /** Дополнительные стили подложки оверлея. */
    overlayClassName?: string
    /** Идёт операция: панель не закрывается ни одним из способов. */
    busy?: boolean
  }) {
  return (
    <SheetPortal>
      <SheetOverlay className={overlayClassName} />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        aria-busy={busy || undefined}
        onOpenAutoFocus={(event) => {
          // Фокус на панель, а не в первое поле: иначе ввод начинается
          // сразу и панель дёргается под пальцем.
          event.preventDefault()
          const el = event.currentTarget as HTMLElement | null
          el?.focus()
          onOpenAutoFocus?.(event)
        }}
        onEscapeKeyDown={(event) => {
          if (busy) event.preventDefault()
          onEscapeKeyDown?.(event)
        }}
        onPointerDownOutside={(event) => {
          if (busy) event.preventDefault()
          onPointerDownOutside?.(event)
        }}
        className={cn("font-ui", sheetVariants({ side, size }), className)}
        {...props}
      >
        {children}
        {showCloseButton && !busy && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            className={cn(
              "absolute top-5 right-5 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground outline-none",
              "transition-[color,background-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
              "hover:bg-accent hover:text-foreground focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
              "disabled:pointer-events-none [&_svg]:size-4",
            )}
          >
            <CloseIcon />
            <span className="sr-only">Закрыть</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("flex shrink-0 flex-col gap-1.5 pr-9", className)} {...props} />
}

function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-body"
      // Отступы больше зоны затухания маски — в покое ничего не бледнеет.
      className={cn(
        "mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 py-4",
        "[mask-image:linear-gradient(to_bottom,transparent_0,black_10px,black_calc(100%-14px),transparent_100%)]",
        className,
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-4 flex shrink-0 flex-wrap justify-end gap-2", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-h3 font-extrabold tracking-tight text-foreground", className)}
      {...props}
    />
  )
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-base text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetOverlay,
  SheetPortal,
  SheetTitle,
  SheetTrigger,
  sheetVariants,
}
