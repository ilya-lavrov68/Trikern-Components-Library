"use client"

import * as React from "react"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"

import { cn } from "../../lib/utils"

/**
 * HoverCard — карточка с деталями при наведении.
 *
 *   <HoverCard>
 *     <HoverCardTrigger asChild><a href="#">@ivan</a></HoverCardTrigger>
 *     <HoverCardContent>Иван Петров, администратор с 2023 года</HoverCardContent>
 *   </HoverCard>
 *
 * Отличие от Tooltip: внутри может быть ссылка, аватар, форматирование и
 * несколько строк — это контент, а не подпись. Отличие от Popover: не
 * требует клика и закрывается сам.
 *
 * Доступность: открывается и при фокусе с клавиатуры, но на тач-устройствах
 * hover нет — поэтому такая карточка не должна содержать единственный путь
 * к действию. Если внутри важная кнопка, берите Popover.
 */
const HoverCard = HoverCardPrimitive.Root
const HoverCardTrigger = HoverCardPrimitive.Trigger

function HoverCardContent({
  className,
  align = "center",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-64 origin-[var(--radix-hover-card-content-transform-origin)]",
          "rounded-[var(--radius-card,var(--radius-item))] border border-border bg-[var(--surface-container)] p-4 text-foreground outline-none",
          "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95",
          "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95",
          className,
        )}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  )
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
