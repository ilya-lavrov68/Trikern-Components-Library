"use client"

import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { Check, ChevronDown, ChevronUp } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * Select — список выбора на Radix: полная поддержка клавиатуры
 * (↑/↓, Home/End, набор с клавиатуры), typeahead и aria-activedescendant.
 *
 *   const [value, setValue] = React.useState<string>()
 *   <Select value={value} onValueChange={setValue}>
 *     <SelectTrigger aria-label="Тариф"><SelectValue placeholder="Выберите тариф" /></SelectTrigger>
 *     <SelectContent>
 *       <SelectItem value="base">Базовый</SelectItem>
 *     </SelectContent>
 *   </Select>
 *
 * Триггер и пункт — контролы одного размера с Input: 40px и 28px.
 * Это не косметика: триггер Select стоит рядом с Input в одной форме, и
 * разница в 4px читается как небрежность, хотя по отдельности всё ровно.
 */
const Select = SelectPrimitive.Root
const SelectGroup = SelectPrimitive.Group
const SelectValue = SelectPrimitive.Value

function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "flex h-10 w-full items-center justify-between gap-2 px-3",
        "rounded-[var(--radius-input)] border border-input bg-card",
        // hover: рамка темнеет к тексту — триггер должен отвечать на курсор,
        // иначе выглядит как статичная плашка с текстом.
        "hover:border-[color-mix(in_oklab,var(--input)_78%,var(--foreground))] hover:bg-card",
        "text-base whitespace-nowrap outline-none",
        "data-[placeholder]:text-muted-foreground",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/25",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "transition-[color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        // Шеврон поворачивается на открытии — единственное движение в триггере
        "[&>svg:last-child]:transition-transform [&>svg:last-child]:duration-[var(--motion-base)] [&>svg:last-child]:ease-[var(--ease-brand)]",
        "data-[state=open]:[&>svg:last-child]:rotate-180",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="size-4 opacity-60" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        position={position}
        className={cn(
          "relative z-50 max-h-[var(--radix-select-content-available-height)] w-fit max-w-[min(22rem,var(--radix-select-content-available-width))] overflow-y-auto overflow-x-hidden scrollbar-thin",
          // Radix пишет minWidth инлайном = ширине триггера. Для формы на
          // 448px четыре коротких варианта превращались в полосы пустоты.
          "[&]:!min-w-[8rem]",
          "font-ui",
          "rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-1 text-foreground",
          position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=top]:-translate-y-1",
          // Вход и выход одной парой: 140 мс, origin у триггера
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98]",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98]",
          "data-[state=open]:duration-[var(--motion-fast)] data-[state=closed]:duration-[var(--motion-instant)]",
          "data-[state=open]:ease-[var(--ease-brand)] data-[state=closed]:ease-[var(--ease-brand-in-out)]",
          "motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none",
          className,
        )}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="flex h-6 cursor-default items-center justify-center text-muted-foreground">
          <ChevronUp className="size-4" />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport
          // Ширина меню не обязана равняться триггеру: для четырёх коротких
          // вариантов меню на 448px — это полосы пустоты, которые глаз читает
          // как ошибку вёрстки. Триггер задаёт левую границу и минимальную
          // ширину, дальше меню растёт по содержимому.
          //
          // !w-auto нужен потому, что Radix ставит minWidth = ширине триггера
          // инлайновым стилем на обёртку; класс поверх инлайна не работает.
          className="p-1"
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="flex h-6 cursor-default items-center justify-center text-muted-foreground">
          <ChevronDown className="size-4" />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-2 py-1.5 text-micro font-bold text-muted-foreground uppercase", className)}
      {...props}
    />
  )
}

function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        // py-1 + leading-5 = 28px, как пункт меню. py-2 давал 40px —
        // пункт был выше самого триггера, что уж совсем нелогично.
        "relative flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-8 pl-2",
        "text-base leading-5 outline-none select-none",
        "transition-colors duration-[var(--motion-instant)]",
        "focus:bg-accent focus:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="absolute right-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="size-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator data-slot="select-separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
