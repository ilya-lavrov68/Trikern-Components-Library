import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * NativeSelect — системный <select> в стилях библиотеки.
 *
 *   <NativeSelect defaultValue="ru">
 *     <option value="ru">Русский</option>
 *     <option value="en">English</option>
 *   </NativeSelect>
 *
 * Зачем, если есть Select: нативный select на мобильном открывает системный
 * барабан — привычный жест, крупные зоны нажатия, работает без Radix и без
 * JS. Для выбора из 3–10 вариантов это часто лучше кастомного списка.
 * Select берите, когда нужны иконки, группы, поиск или мультивыбор.
 */
function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div data-slot="native-select-wrapper" className="relative">
      <select
        data-slot="native-select"
        className={cn(
          "h-9 w-full appearance-none rounded-[var(--radius-input)] border border-input bg-transparent px-3 pr-8 text-sm shadow-sm",
          "transition-[color,box-shadow] outline-none",
          "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
          "dark:bg-input/30",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
    </div>
  )
}

export { NativeSelect }
