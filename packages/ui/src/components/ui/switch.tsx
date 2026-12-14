"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"

import { cn } from "../../lib/utils"

/**
 * Switch — переключатель на Radix (role="switch", aria-checked).
 *
 * Включён — акцентный primary, выключен — input. Ручка едет за fast с
 * лёгким перелётом (ease-emphasis): 14px хода — единственное место, где
 * отскок читается как «щёлкнуло», а не как анимация ради анимации.
 * Цвет трека идёт тем же временем, но без перелёта.
 * Reduced motion: движение отключается, состояние различимо по цвету и позиции.
 */
function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent outline-none",
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
        "hover:data-[state=unchecked]:bg-[color-mix(in_oklab,var(--input)_82%,var(--foreground))]",
        "hover:data-[state=checked]:bg-[color-mix(in_oklab,var(--primary)_90%,white)]",
        "active:data-[state=unchecked]:bg-[color-mix(in_oklab,var(--input)_70%,var(--foreground))]",
        "active:data-[state=checked]:bg-[color-mix(in_oklab,var(--primary)_85%,black)]",
        "active:duration-[var(--motion-instant)]",
        "focus-visible:border-ring focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        "aria-invalid:ring-destructive/25",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-full bg-background ring-0",
          "data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0.5",
          // Ход ручки: fast с перелётом. При reduced motion ручка просто стоит
          // на месте — смена цвета остаётся достаточным сигналом.
          "transition-transform duration-[var(--motion-fast)] ease-[var(--ease-brand-emphasis)]",
          "motion-reduce:transition-none",
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
