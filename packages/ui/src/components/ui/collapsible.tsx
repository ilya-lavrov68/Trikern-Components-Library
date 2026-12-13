"use client"

import * as React from "react"
import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"

import { cn } from "../../lib/utils"

/**
 * Collapsible — один сворачиваемый блок.
 *
 *   <Collapsible defaultOpen>
 *     <CollapsibleTrigger asChild><Button variant="ghost">Подробнее</Button></CollapsibleTrigger>
 *     <CollapsibleContent>Скрытый текст</CollapsibleContent>
 *   </Collapsible>
 *
 * Отличие от Accordion: Accordion управляет набором блоков и помнит, какой
 * открыт; Collapsible — одиночный, вставляется куда угодно. Часто нужен
 * для «Показать ещё» в описании товара или дополнительных настроек формы.
 *
 * Содержимое анимируется по измеренной высоте (--radix-collapsible-content-height),
 * поэтому высота текста не важна. Уважает prefers-reduced-motion.
 */
const Collapsible = CollapsiblePrimitive.Root

const CollapsibleTrigger = CollapsiblePrimitive.CollapsibleTrigger

function CollapsibleContent({ className, children, ...props }: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  return (
    <CollapsiblePrimitive.CollapsibleContent
      data-slot="collapsible-content"
      className={className}
      {...props}
    >
      <div
        className={cn(
          "overflow-hidden",
          // Длительность и easing заданы в styles.css: --animate-accordion-*
          // собраны из var(--motion-base) и var(--ease-brand).
          "motion-safe:data-[state=open]:animate-accordion-down motion-safe:data-[state=closed]:animate-accordion-up",
          "motion-reduce:animate-none",
        )}
      >
        {children}
      </div>
    </CollapsiblePrimitive.CollapsibleContent>
  )
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent }
