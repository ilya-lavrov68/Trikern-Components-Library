import * as React from "react"

import { cn } from "../../lib/utils"

/**
 * Kbd — обозначение клавиши или сочетания.
 *
 *   <Kbd>⌘</Kbd> <Kbd>K</Kbd>
 *
 * Нужен в подсказках, командной палитре и документации: пользователь видит,
 * какую клавишу нажать, в том же виде, что в системе. Начертание —
 * mono, чтобы буквы не «прыгали» между раскладками.
 */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 min-w-5 items-center justify-center gap-1",
        "rounded-[var(--radius-item)] border border-border bg-muted px-1.5",
        "font-mono text-[0.6875rem] font-medium text-muted-foreground select-none",
        "[&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  )
}

/** KbdGroup — несколько клавиш подряд, например ⌘ + K. */
function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="kbd-group" className={cn("inline-flex items-center gap-1", className)} {...props} />
}

export { Kbd, KbdGroup }
