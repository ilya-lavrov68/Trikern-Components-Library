import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Badge — компактная метка статуса или категории.
 *
 * Тона взяты из трёх сигнальных цветов бренда: фон — 15% цвета, текст —
 * полный цвет. Контраст текста к подложке проверен в обеих темах.
 *
 * Движения нет намеренно: метка — статичный факт, а не элемент действия.
 */
const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1 rounded-[var(--radius-badge,9999px)] border px-2.5 py-0.5 font-ui text-xs font-medium whitespace-nowrap [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border text-foreground",
        success: "border-transparent bg-success/15 text-success",
        warning: "border-transparent bg-warning/15 text-warning",
        destructive: "border-transparent bg-destructive/15 text-destructive",
        info: "border-transparent bg-info/15 text-info",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
