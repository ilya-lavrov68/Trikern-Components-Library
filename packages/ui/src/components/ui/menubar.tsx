"use client"

import * as React from "react"
import * as MenubarPrimitive from "@radix-ui/react-menubar"
// avoid-ai-design-ignore: I3 — Check/Circle/ChevronRight — отметки и подменю
import { Check, ChevronRight, Circle } from "lucide-react"

import { cn } from "../../lib/utils"

/**
 * Menubar — строка меню как в десктопных приложениях.
 *
 *   <Menubar>
 *     <MenubarMenu>
 *       <MenubarTrigger>Файл</MenubarTrigger>
 *       <MenubarContent>
 *         <MenubarItem>Открыть… <MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
 *       </MenubarContent>
 *     </MenubarMenu>
 *   </Menubar>
 *
 * Нужен в редакторах и инструментах, где ролей много и они объединены в
 * разделы. В обычном веб-приложении это лишний вес — там нужна навигация
 * (NavigationMenu), а не меню приложения.
 *
 * Работает с клавиатуры по-десктопному: стрелки ходят между разделами,
 * Tab выходит из меню.
 */
function Menubar({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn("flex h-9 items-center gap-1 rounded-[var(--radius-control)] border border-border bg-card p-1", className)}
      {...props}
    />
  )
}

function MenubarMenu({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />
}

function MenubarGroup({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Group>) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />
}

function MenubarPortal({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
  return <MenubarPrimitive.Portal data-slot="menubar-portal" {...props} />
}

function MenubarRadioGroup({ ...props }: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />
}

function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        "flex cursor-pointer items-center rounded-[var(--radius-control)] px-2 py-1 text-base font-medium outline-none select-none",
        "focus:bg-accent data-[state=open]:bg-accent active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:duration-[var(--motion-instant)]",
        className,
      )}
      {...props}
    />
  )
}

function MenubarContent({ className, align = "start", alignOffset = -4, sideOffset = 6, ...props }: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  return (
    <MenubarPortal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        className={cn(
          "z-50 min-w-[12rem] overflow-hidden rounded-[var(--radius-panel)] surface-glass p-1 text-foreground font-ui",
          className,
        )}
        {...props}
      />
    </MenubarPortal>
  )
}

function MenubarItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & { inset?: boolean; variant?: "default" | "destructive" }) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-variant={variant}
      className={cn(
        "relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]",
        "focus:bg-accent focus:text-accent-foreground active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:text-accent-foreground active:duration-[var(--motion-instant)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "data-[variant=destructive]:text-destructive",
        inset && "pl-8",
        className,
      )}
      {...props}
    />
  )
}

function MenubarCheckboxItem({ className, children, checked, ...props }: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      className={cn(
        "relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-2 pl-8 text-base leading-5 outline-none select-none transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]",
        "focus:bg-accent active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:duration-[var(--motion-instant)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator><Check className="size-4" /></MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
}

function MenubarRadioItem({ className, children, ...props }: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      className={cn(
        "relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-2 pl-8 text-base leading-5 outline-none select-none transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]",
        "focus:bg-accent active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:duration-[var(--motion-instant)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <MenubarPrimitive.ItemIndicator><Circle className="size-2 fill-current" /></MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
}

function MenubarLabel({ className, inset, ...props }: React.ComponentProps<typeof MenubarPrimitive.Label> & { inset?: boolean }) {
  return <MenubarPrimitive.Label data-slot="menubar-label" className={cn("px-2 py-1.5 text-micro font-medium text-muted-foreground", inset && "pl-8", className)} {...props} />
}

function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return <MenubarPrimitive.Separator data-slot="menubar-separator" className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
}

function MenubarShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="menubar-shortcut" className={cn("ml-auto font-mono text-micro tabular-nums text-muted-foreground", className)} {...props} />
}

function MenubarSub({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({ className, inset, children, ...props }: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & { inset?: boolean }) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none",
        "focus:bg-accent data-[state=open]:bg-accent active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:duration-[var(--motion-instant)]",
        inset && "pl-8",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRight className="ml-auto size-4" />
    </MenubarPrimitive.SubTrigger>
  )
}

function MenubarSubContent({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return (
    <MenubarPrimitive.SubContent
      data-slot="menubar-sub-content"
      className={cn("z-50 min-w-[8rem] overflow-hidden rounded-[var(--radius-item)] surface-glass p-1 text-foreground", className)}
      {...props}
    />
  )
}

export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarPortal,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
}
