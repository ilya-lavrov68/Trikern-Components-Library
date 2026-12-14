"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "../../lib/utils"

/**
 * Tabs — переключатель разделов на Radix (roving tabindex, стрелки ←/→).
 *
 * Активный триггер получает герой-цвет. Переход цвета — fast: вкладка
 * должна отвечать на клик раньше, чем пользователь дочитает её название.
 * Стрелки и Home/End работают по умолчанию, фокус виден с клавиатуры.
 */
const Tabs = TabsPrimitive.Root

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "inline-flex h-10 items-center gap-1 rounded-[var(--radius-pill,9999px)] bg-secondary p-1",
        className,
      )}
      {...props}
    />
  )
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex h-8 items-center justify-center gap-1.5 rounded-[var(--radius-pill,9999px)] px-3.5",
        "text-base font-bold whitespace-nowrap text-muted-foreground outline-none select-none",
        "hover:text-foreground active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:text-foreground",
        "active:duration-[var(--motion-instant)]",
        "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "transition-[color,background-color,] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn(
        "mt-4 outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        // Контент проявляется, а не подменяется мгновенно
        "data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:duration-[var(--motion-base)]",
        "motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  )
}

export { Tabs, TabsContent, TabsList, TabsTrigger }
