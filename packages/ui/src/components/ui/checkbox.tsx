"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
// avoid-ai-design-ignore: I3 — Check/Minus — галочка и «частично» чекбокса
import { Check, Minus } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * Checkbox — флажок на Radix.
 *
 * indeterminate поддерживается («частично выбрано» в древовидных списках):
 *   <Checkbox checked="indeterminate" />
 *
 * Галочка не появляется рывком: она прорастает из 60% за 90 мс. Это
 * единственное движение — сам квадрат меняет цвет за fast. Клик по label
 * с htmlFor переключает флажок, фокус-кольцо видно с клавиатуры.
 */
function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        // Квадрат 16px: меньше — промах на тач-экране, больше — не встаёт
        // в строку с 14px-текстом. Радиус 4px здесь единственное место,
        // где он уместен: у квадрата углы и должны быть почти прямыми.
        "peer size-4 shrink-0 rounded-[var(--radius-micro)] border border-input bg-card outline-none",
        // Рамка темнеет под курсором: до клика видно, что с элементом
        // можно взаимодействовать.
        "hover:border-[color-mix(in_oklab,var(--input)_55%,var(--foreground))]",
        "active:border-[color-mix(in_oklab,var(--input)_40%,var(--foreground))]",
        "active:duration-[var(--motion-instant)]",
        // transition объявляется один раз: два списка свойств конкурируют,
        // и второй молча отменяет первый.
        "transition-[color,background-color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        "focus-visible:border-ring focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/25",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={cn(
          "flex items-center justify-center text-current",
          // Галочка «прорастает»: 60% → 100% за instant, без отскока
          "animate-in zoom-in-50 duration-[var(--motion-instant)] ease-[var(--ease-brand-emphasis)]",
          "motion-reduce:animate-none",
        )}
      >
        {props.checked === "indeterminate" ? <Minus className="size-3.5" /> : <Check className="size-3.5" />}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
