import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Marker — маленькая пометка-статус: источник ответа, шаг процесса,
 * тип записи.
 *
 *   <Marker variant="success">Проверено</Marker>
 *   <Marker variant="warning" icon={<Clock />}>В обработке</Marker>
 *
 * Отличие от Badge: Badge — для счётчиков и категорий с подложкой;
 * Marker — компактная текстовая метка без декоративной точки. Иконка
 * необязательна, а сам текст всегда называет статус.
 */
const markerVariants = cva("inline-flex items-center gap-1.5 text-micro font-medium", {
  variants: {
    variant: {
      default: "text-muted-foreground",
      success: "text-success",
      warning: "text-warning",
      danger: "text-destructive",
      info: "text-info",
    },
  },
  defaultVariants: { variant: "default" },
})

function Marker({
  className,
  variant,
  icon,
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof markerVariants> & { icon?: React.ReactNode }) {
  return (
    <span data-slot="marker" data-variant={variant} className={cn(markerVariants({ variant }), className)} {...props}>
      {icon && <span className="inline-flex shrink-0 [&_svg]:size-3.5">{icon}</span>}
      {children}
    </span>
  )
}

export { Marker }
