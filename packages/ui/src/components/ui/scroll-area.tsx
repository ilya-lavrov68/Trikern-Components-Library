"use client"

import * as React from "react"
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { cn } from "../../lib/utils"

/**
 * ScrollArea — прокручиваемая область с тонким ползунком.
 *
 *   <ScrollArea className="h-72 rounded border border-border">
 *     <div className="p-4">Длинный список</div>
 *   </ScrollArea>
 *
 * Зачем, если есть overflow-auto: системный ползунок в Windows/Linux
 * выглядит чужеродно рядом с интерфейсом и занимает 15 px. ScrollArea
 * рисует свой поверх контента, с задержкой исчезновения и поддержкой
 * тача.
 *
 * Внутренний контент обязан иметь фиксированную высоту у самого
 * ScrollArea (h-72, max-h-…), иначе он растянется и прокрутки не будет.
 *
 * Для больших таблиц (1000+ строк) выгоднее виртуализация — ScrollArea
 * держит все элементы в DOM.
 */
function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="size-full rounded-[inherit] outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Scrollbar>) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        // Трек прозрачный: ползунок Radix не должен выглядеть полосой.
        "flex touch-none p-px transition-colors duration-[var(--motion-fast)] select-none",
        orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent",
        orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent",
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-muted-foreground/35 transition-colors duration-[var(--motion-fast)] hover:bg-muted-foreground/55 active:bg-muted-foreground/75" />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollArea, ScrollBar }
