import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Textarea — многострочное поле в том же ритме, что и Input.
 * Вертикальный ресайз разрешён (горизонтальный выключен, чтобы не ломать сетку).
 * Счётчик символов — отдельным блоком рядом с label (см. Field), не внутри.
 */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full rounded-[var(--radius-input)] border border-input bg-background px-3 py-2",
        "hover:border-[color-mix(in_oklab,var(--input)_78%,var(--foreground))]",
        "text-base shadow-xs outline-none placeholder:text-muted-foreground",
        "field-sizing-content resize-y",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        "transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
