"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * Accordion — раскрывающиеся секции на Radix.
 *
 * Режимы:
 *   type="single" collapsible  — открыта одна секция, можно схлопнуть все;
 *   type="multiple"            — открыто сколько угодно.
 *
 * a11y: триггер — это <button> с aria-expanded/aria-controls из Radix,
 * навигация ↑/↓ между заголовками работает из коробки.
 *
 * Высота анимируется через CSS-переменную --radix-accordion-content-height,
 * которую Radix обновляет сам; prefers-reduced-motion отключает движение.
 */
const Accordion = AccordionPrimitive.Root

function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b border-border last:border-b-0", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "flex flex-1 items-center justify-between gap-3 py-4 text-left text-sm font-bold outline-none",
          "hover:text-primary motion-safe:transition-colors",
          "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:rounded-[var(--radius-badge,var(--radius-micro))]",
          "disabled:pointer-events-none disabled:opacity-50",
          "[&[data-state=open]>svg]:rotate-180",
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDown className="size-4 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className={cn(
        "overflow-hidden text-sm",
        // Radix сам обновляет --radix-accordion-content-height под фактическую высоту
        "motion-safe:data-[state=closed]:animate-accordion-up",
        "motion-safe:data-[state=open]:animate-accordion-down",
        className,
      )}
      {...props}
    >
      <div className="pb-4 text-muted-foreground">{children}</div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
