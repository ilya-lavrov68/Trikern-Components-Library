"use client"

import * as React from "react"
import { Command as CommandPrimitive } from "cmdk"
import { Search } from "lucide-react"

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
function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-[var(--radius-panel)] surface-glass text-popover-foreground font-ui",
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
      <DialogContent className="overflow-hidden p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-micro [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="flex h-10 items-center gap-2 border-b px-3">
      <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "flex h-10 w-full bg-transparent py-3 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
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
        "relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none",
        // В палитре команд курсор прыгает по списку стрелками — подсветка
        // обязана быть мгновенной, иначе непонятно, что выбрано сейчас.
        "transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]",
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
        "active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:text-accent-foreground data-[selected=true]:active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))]",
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
