"use client"

import * as React from "react"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../../lib/utils"

/**
 * Toggle — кнопка с двумя состояниями.
 *
 *   <Toggle aria-label="Жирный" pressed={bold} onPressedChange={setBold}><Bold /></Toggle>
 *
 * Отличие от Button: у Toggle есть состояние on/off, которое видно
 * (`data-state="on"`). Отличие от Switch и Checkbox: Toggle — действие в
 * панели инструментов, его результат применяется сразу (форматирование,
 * фильтр), а не откладывается до «Сохранить». Switch/Checkbox — для
 * настроек.
 *
 * Никогда не используйте Toggle для «включить функцию» в форме: состояние
 * потеряется при закрытии. Для настроек — Switch.
 *
 * Включённое состояние — surface-accent, а не второй цвет: в панели
 * инструментов таких кнопок может быть пять, и герой-цвет на всех сразу
 * превращает панель в светофор.
 */
const toggleVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button,var(--radius-item))] text-base font-medium",
    "outline-none select-none",
    "transition-[color,background-color,border-color,] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
    "active:duration-[var(--motion-instant)]",
    "hover:bg-muted hover:text-muted-foreground active:bg-[color-mix(in_oklab,var(--muted)_86%,var(--foreground))] active:text-foreground",
    "data-[state=on]:active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] data-[state=on]:active:text-accent-foreground",
    "focus-visible:border-ring focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
    "disabled:pointer-events-none disabled:opacity-50",
    "data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
    "[&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:text-accent-foreground",
      },
      size: {
        sm: "h-8 min-w-8 px-2",
        md: "h-9 min-w-9 px-2.5",
        lg: "h-10 min-w-10 px-3",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

function Toggle({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
