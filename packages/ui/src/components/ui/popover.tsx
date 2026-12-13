"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

import { cn } from "../../lib/utils"

/**
 * Popover — всплывающая панель с произвольным содержимым.
 *
 *   <Popover>
 *     <PopoverTrigger asChild><Button>Открыть</Button></PopoverTrigger>
 *     <PopoverContent align="start">…</PopoverContent>
 *   </Popover>
 *
 * Отличия от Tooltip: focusable, живёт до явного закрытия, внутри можно
 * держать форму или меню. Отличия от Select: содержимое любое.
 *
 * Позиционирование — Popper: Radix сам переворачивает панель у края экрана
 * и держит её в вьюпорте (avail-width/height). Esc и клик вне закрывают.
 * По клику вне фокус возвращается на триггер сам.
 */
const Popover = PopoverPrimitive.Root

function PopoverTrigger({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverAnchor({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "font-ui",
          "z-50 w-72 origin-[var(--radix-popover-content-transform-origin)]",
          "rounded-[var(--radius-card,var(--radius-item))] border border-border bg-[var(--surface-container)] p-4 text-foreground",
          "outline-none",
          "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95",
          "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95",
          "motion-safe:data-[side=bottom]:slide-in-from-top-2 motion-safe:data-[side=top]:slide-in-from-bottom-2",
          "motion-safe:data-[side=left]:slide-in-from-right-2 motion-safe:data-[side=right]:slide-in-from-left-2",
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}

export { Popover, PopoverAnchor, PopoverContent, PopoverTrigger }
