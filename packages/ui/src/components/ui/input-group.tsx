import * as React from "react"

import { cn } from "../../lib/utils"
import { Button } from "./button"

/**
 * InputGroup — одно поле с боковыми или блочными дополнениями.
 *
 *   <InputGroup>
 *     <InputGroupInput placeholder="Введите домен" />
 *     <InputGroupAddon align="inline-end">
 *       <InputGroupText>.trikern.com</InputGroupText>
 *     </InputGroupAddon>
 *   </InputGroup>
 *
 * Addon ставится после контрола в DOM, а `align` задаёт визуальное место.
 * Так порядок фокуса совпадает с порядком чтения, даже если подпись или
 * кнопка нарисована слева от поля. Клавиатурный фокус и ошибка подсвечивают
 * общую рамку — не отдельные половины составного поля.
 */
function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="input-group"
      className={cn(
        "relative grid w-full min-w-0 rounded-[var(--radius-input)] border border-input bg-card",
        "transition-[border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        "focus-within:border-ring focus-within:ring-(length:--focus-ring-width) focus-within:ring-(--focus-ring-color)",
        "aria-invalid:border-destructive aria-invalid:focus-within:ring-destructive/25",
        className,
      )}
      {...props}
    />
  )
}

type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end"

const addonAlignments: Record<InputGroupAddonAlign, string> = {
  "inline-start": "h-full items-center px-3",
  "inline-end": "h-full items-center px-3",
  "block-start": "w-full items-center gap-2 border-b border-border px-3 py-2",
  "block-end": "w-full items-center gap-2 border-t border-border px-3 py-2",
}

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & { align?: InputGroupAddonAlign }) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "z-10 inline-flex min-w-0 text-muted-foreground",
        addonAlignments[align],
        className,
      )}
      {...props}
    />
  )
}

function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input-group-control"
      className={cn(
        "h-10 w-full min-w-0 rounded-[inherit] border-0 bg-transparent px-3",
        "font-ui text-base text-foreground outline-none placeholder:text-muted-foreground",
        "focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  )
}

function InputGroupTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="input-group-control"
      className={cn(
        "min-h-24 w-full min-w-0 resize-y rounded-[inherit] border-0 bg-transparent px-3 py-2",
        "font-ui text-base text-foreground outline-none placeholder:text-muted-foreground",
        "focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  )
}

function InputGroupButton({
  className,
  variant = "ghost",
  size = "sm",
  type = "button",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="input-group-button"
      type={type}
      variant={variant}
      size={size}
      className={cn("h-8", className)}
      {...props}
    />
  )
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="input-group-text"
      className={cn("text-small text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
}
export type { InputGroupAddonAlign }
