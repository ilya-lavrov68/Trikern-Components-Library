import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Badge — компактная метка статуса или категории.
 *
 * default, secondary и outline остаются нейтральными; `brand` — явный
 * залитый primary. Семантические тона используют 15% подложку и полный цвет
 * текста, контраст которого проверен в обеих темах.
 *
 * Движения нет намеренно: метка — статичный факт, а не элемент действия.
 *
 * Вариант `on-strong` — для меток на цветной подложке (hero-градиент,
 * залитая кнопка, баннер). Обычные тона берут цвета из темы и на насыщенном
 * синем читаются как грязь: secondary-серый сливается, success-зелёный
 * спорит с фоном. Здесь подложка — белая полупрозрачность, текст белый,
 * и метка остаётся читаемой на любом насыщенном фоне.
 */
const badgeVariants = cva(
  "inline-flex w-fit items-center gap-1 rounded-[var(--radius-badge)] border border-border px-2.5 py-0.5 font-ui text-micro font-medium whitespace-nowrap [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-secondary text-secondary-foreground",
        brand: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border text-foreground",
        success: "border-transparent bg-success/15 text-success",
        warning: "border-transparent bg-warning/15 text-warning",
        destructive: "border-transparent bg-destructive/15 text-destructive",
        info: "border-transparent bg-info/15 text-info",
        "on-strong": "border-[var(--line-on-strong)] bg-[var(--overlay-on-strong)] text-[oklch(0.985_0_0)] backdrop-blur-sm",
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
