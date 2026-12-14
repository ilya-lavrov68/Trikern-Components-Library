"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { Circle } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * RadioGroup — группа одиночного выбора на Radix.
 *
 * Навигация стрелками ↑/↓/←/→ переключает значение (roving tabindex),
 * Tab заходит в группу одним нажатием — так работает role="radiogroup".
 *
 * Точка внутри прорастает за instant: выбор уже сделан, и задерживать
 * подтверждение нельзя. Кольцо и цвет идут за fast.
 *
 *   <RadioGroup defaultValue="monthly" onValueChange={setPeriod}>
 *     <div className="flex items-center gap-2">
 *       <RadioGroupItem value="monthly" id="monthly" />
 *       <Label htmlFor="monthly">Месяц</Label>
 *     </div>
 *   </RadioGroup>
 */
function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-2.5", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "aspect-square size-4 shrink-0 rounded-full border border-input bg-card outline-none",
        "hover:border-[color-mix(in_oklab,var(--input)_55%,var(--foreground))]",
        "active:border-[color-mix(in_oklab,var(--input)_40%,var(--foreground))]",
        "active:duration-[var(--motion-instant)]",
        "transition-[color,background-color,border-color]",
        "duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        "focus-visible:border-ring focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/25",
        "data-[state=checked]:border-primary data-[state=checked]:text-primary",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className={cn(
          "relative flex size-full items-center justify-center",
          "animate-in zoom-in-50 duration-[var(--motion-instant)] ease-[var(--ease-brand-emphasis)]",
          "motion-reduce:animate-none",
        )}
      >
        <Circle className="size-2 fill-current stroke-none" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
