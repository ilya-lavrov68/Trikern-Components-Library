import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { InfoCircleIcon, CheckCircleIcon, DangerTriangleIcon, DangerCircleIcon } from "@solar-icons/react/linear"
import type { Icon } from "@solar-icons/react/lib/types"

import { cn } from "../../lib/utils"

/**
 * Alert — статичный блок статуса (в отличие от Toast не исчезает).
 * Иконка выбирается по варианту; ошибка получает role="alert",
 * остальные — role="status", чтобы скринридер озвучивал их мягче.
 */
const alertVariants = cva(
  "relative flex w-full items-start gap-3 rounded-[var(--radius-card,var(--radius-item))] border border-border px-4 py-3 text-base [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border-border bg-card text-card-foreground [&>svg]:text-muted-foreground",
        info: "border-transparent bg-info/15 text-info [&>svg]:text-info",
        success: "border-transparent bg-success/15 text-success [&>svg]:text-success",
        warning: "border-transparent bg-warning/15 text-warning [&>svg]:text-warning",
        destructive: "border-transparent bg-destructive/15 text-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

const ICONS: Record<string, Icon> = {
  default: InfoCircleIcon,
  info: InfoCircleIcon,
  success: CheckCircleIcon,
  warning: DangerTriangleIcon,
  destructive: DangerCircleIcon,
}

function Alert({
  className,
  variant = "default",
  icon,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & {
    /** Передать false, чтобы убрать иконку; свой компонент — чтобы заменить. */
    icon?: React.ReactNode | false
  }) {
  const Icon = ICONS[variant ?? "default"] ?? InfoCircleIcon
  const role = variant === "destructive" ? "alert" : "status"
  return (
    <div
      data-slot="alert"
      role={role}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      {icon === false ? null : (icon ?? <Icon />)}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="alert-title" className={cn("mb-0.5 leading-none font-bold", className)} {...props} />
}

function AlertDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="alert-description" className={cn("text-base opacity-85", className)} {...props} />
}

export { Alert, AlertDescription, AlertTitle, alertVariants }
