"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "../../lib/utils"

/**
 * Tooltip — подсказка на Radix (Portal, collision-aware позиционирование).
 *
 * Появляется по hover и по keyboard-focus, закрывается по Esc. Задержку
 * задаёт TooltipProvider (delayDuration): 300–500 мс — рабочий диапазон,
 * иначе подсказки начинают мешать.
 *
 * Появление короткое (fast) и без отскока: это подсказка, а не событие.
 */
const TooltipProvider = TooltipPrimitive.Provider
const Tooltip = TooltipPrimitive.Root
const TooltipTrigger = TooltipPrimitive.Trigger

function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-fit max-w-xs rounded-[var(--radius-badge,var(--radius-micro))] px-2.5 py-1.5 font-ui",
          "bg-[var(--on-dark)] text-micro font-medium text-[var(--ink)] shadow-md",
          "animate-in fade-in-0 zoom-in-[0.97] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-[var(--motion-instant)]",
          "motion-reduce:animate-none",
          className,
        )}
        {...props}
      >
        {children}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
