"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { MagnifierIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog"

/**
 * Command — палитра команд и поиск по списку.
 *
 *   <Command>
 *     <CommandInput placeholder="Поиск или команда…" />
 *     <CommandList>
 *       <CommandEmpty>Ничего не найдено</CommandEmpty>
 *       <CommandGroup heading="Действия">
 *         <CommandItem onSelect={save}>Сохранить</CommandItem>
 *       </CommandGroup>
 *     </CommandList>
 *   </Command>
 *
 * Отличие от Select: пользователь не выбирает из известного списка, а
 * ищет — есть ввод, фильтрация, группы и нечёткое совпадение. Отличие от
 * Combobox: Command самодостаточен (палитра по ⌘K), Combobox — поле с
 * выпадающим списком.
 *
 * Фильтрация по умолчанию нечувствительна к опечаткам в начале слова;
 * CommandDialog — готовое модальное окно для ⌘K.
 */
/**
 * `surface="bare"` — Command кладут внутрь панели, которая уже несёт
 * поверхность (Popover у Combobox, Dialog у CommandDialog): второй
 * `surface-glass` поверх первого даёт двойное размытие и двойную кромку,
 * заметные как «панель в панели». Внутри своей поверхности Command
 * остаётся без фона, радиуса и тени.
 */
function Command({ className, surface = "panel", ...props }: React.ComponentProps<typeof CommandPrimitive> & {
  surface?: "panel" | "bare"
}) {
  return (
    <CommandPrimitive
      data-slot="command"
      data-surface={surface}
      className={cn(
        "flex size-full flex-col overflow-hidden text-popover-foreground font-ui",
        surface === "panel" && "rounded-[var(--radius-panel)] surface-glass",
        className,
      )}
      {...props}
    />
  )
}

function CommandDialog({
  title = "Команды",
  description = "Поиск по командам и разделам",
  children,
  ...props
}: React.ComponentProps<typeof Dialog> & { title?: string; description?: string }) {
  return (
    <Dialog {...props}>
      <DialogContent className="overflow-hidden p-0 [&_[data-slot=dialog-close]]:top-1 [&_[data-slot=dialog-close]]:right-1 [&_[data-slot=command-input-wrapper]]:pr-14">
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Command surface="bare" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-micro [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="flex h-10 items-center gap-2 border-b border-border px-3">
      <MagnifierIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "flex h-10 w-full bg-transparent py-2 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn("max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto scrollbar-thin", className)}
      {...props}
    />
  )
}

function CommandEmpty({ ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="py-8 text-center text-base text-muted-foreground"
      {...props}
    />
  )
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn("overflow-hidden p-1 text-foreground", className)}
      {...props}
    />
  )
}

function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return <CommandPrimitive.Separator data-slot="command-separator" className={cn("my-1 h-px bg-border", className)} {...props} />
}

function CommandItem({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "relative flex min-w-0 cursor-pointer items-center gap-2 rounded-[var(--radius-inner)] px-2 py-1.5 text-base leading-5 outline-none select-none",
        // В палитре команд курсор прыгает по списку стрелками — подсветка
        // обязана быть мгновенной, иначе непонятно, что выбрано сейчас.
        "transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]",
        "data-[selected=true]:bg-primary/10 data-[selected=true]:text-brand-700 dark:data-[selected=true]:text-brand-300",
        "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
        "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  )
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto flex shrink-0 items-center gap-1 font-mono text-micro tabular-nums text-muted-foreground",
        // Kbd внутри наследует размер строки и растягивается по высоте —
        // клавиши становятся разной высоты в зависимости от текста рядом.
        // Фиксируем: 20px, как в Kbd по умолчанию.
        "[&_[data-slot=kbd]]:h-5 [&_[data-slot=kbd]]:min-w-5 [&_[data-slot=kbd]]:px-1",
        className,
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
}
