import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Bubble — реплика в диалоге (сообщение чата, комментарий, письмо).
 *
 *   <Bubble variant="primary" align="end">
 *     <BubbleContent>Сколько стоит доставка?</BubbleContent>
 *   </Bubble>
 *
 * align="end" — реплика пользователя справа, "start" — собеседника или
 * ассистента слева. Форма с «хвостом» у угла, ближайшего к автору: так
 * глаз сразу понимает, кто говорит, без чтения подписи.
 *
 * Не используйте разные цвета для каждого участника: различайте
 * положением и, при необходимости, аватаром. Цвет — для роли
 * (пользователь / система), а не для личности.
 */
const bubbleVariants = cva("flex w-fit max-w-[85%] flex-col gap-1", {
  variants: {
    align: {
      start: "self-start",
      end: "self-end items-end",
    },
    variant: {
      default: "",
      primary: "",
      muted: "",
    },
  },
  defaultVariants: { align: "start", variant: "default" },
})

const bubbleContentVariants = cva("rounded-[var(--radius-card)] px-3.5 py-2 text-base leading-relaxed", {
  variants: {
    variant: {
      default: "bg-muted text-foreground",
      primary: "bg-primary text-primary-foreground",
      muted: "bg-transparent text-muted-foreground",
    },
    align: {
      start: "rounded-tl-[var(--radius-control)]",
      end: "rounded-tr-[var(--radius-control)]",
    },
  },
  defaultVariants: { variant: "default", align: "start" },
})

type BubbleContextValue = { align?: "start" | "end"; variant?: "default" | "primary" | "muted" }
const BubbleContext = React.createContext<BubbleContextValue>({})

function Bubble({
  className,
  align,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof bubbleVariants>) {
  return (
    <BubbleContext.Provider value={{ align: align ?? undefined, variant: variant ?? undefined }}>
      <div data-slot="bubble" className={cn(bubbleVariants({ align, variant }), className)} {...props} />
    </BubbleContext.Provider>
  )
}

function BubbleContent({
  className,
  variant,
  align,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof bubbleContentVariants>) {
  const ctx = React.useContext(BubbleContext)
  return (
    <div
      data-slot="bubble-content"
      className={cn(bubbleContentVariants({ variant: variant ?? ctx.variant, align: align ?? ctx.align }), className)}
      {...props}
    />
  )
}

function BubbleMeta({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="bubble-meta" className={cn("px-1 text-nano text-muted-foreground", className)} {...props} />
}

export { Bubble, BubbleContent, BubbleMeta }
