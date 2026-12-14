import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Empty — пустое состояние: данных нет, список ещё не создан, фильтр ничего
 * не нашёл.
 *
 *   <Empty>
 *     <EmptyHeader>
 *       <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
 *       <EmptyTitle>Пока ни одной задачи</EmptyTitle>
 *       <EmptyDescription>Создайте первую — она появится здесь.</EmptyDescription>
 *     </EmptyHeader>
 *     <EmptyContent><Button>Новая задача</Button></EmptyContent>
 *   </Empty>
 *
 * Правило: пустой экран обязан объяснять, почему пусто, и что сделать.
 * «Нет данных» без действия — тупик для пользователя. Если пусто из-за
 * фильтра, кнопка должна сбрасывать фильтр, а не предлагать создать заново.
 */
function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn("flex flex-col items-center justify-center gap-4 px-6 py-12 text-center", className)}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-sm flex-col items-center gap-2", className)} {...props} />
}

const emptyMediaVariants = cva("flex items-center justify-center text-muted-foreground", {
  variants: {
    variant: {
      default: "",
      icon: "size-12 rounded-full bg-muted [&_svg]:size-5",
      image: "mb-2 [&_svg]:size-10",
    },
  },
  defaultVariants: { variant: "default" },
})

function EmptyMedia({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return <div data-slot="empty-media" className={cn(emptyMediaVariants({ variant }), className)} {...props} />
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="empty-title" className={cn("text-base font-semibold", className)} {...props} />
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("text-base text-muted-foreground", className)} {...props} />
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("flex flex-wrap items-center justify-center gap-2", className)} {...props} />
}

export { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent }
