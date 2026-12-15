"use client"

import * as React from "react"
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu"
import { cva } from "class-variance-authority"
import { AltArrowDownIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"

/**
 * NavigationMenu — главное меню сайта с выпадающими разделами.
 *
 *   <NavigationMenu>
 *     <NavigationMenuList>
 *       <NavigationMenuItem>
 *         <NavigationMenuTrigger>Продукт</NavigationMenuTrigger>
 *         <NavigationMenuContent>
 *           <NavigationMenuLink href="/features">Возможности</NavigationMenuLink>
 *         </NavigationMenuContent>
 *       </NavigationMenuItem>
 *     </NavigationMenuList>
 *   </NavigationMenu>
 *
 * Отличие от DropdownMenu: это навигация по сайту, а не действия над
 * данными. Открывается по наведению (на десктопе) и по клику, ходит
 * стрелками, закрывается Esc. Внутри — ссылки, поэтому <a>, а не <button>.
 *
 * Подсветка выбранного раздела задаётся через data-active на ссылке —
 * он же нужен скринридеру.
 */
function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & { viewport?: boolean }) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn("relative flex max-w-max flex-1 items-center justify-center", className)}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("group flex flex-1 list-none items-center justify-center gap-1", className)}
      {...props}
    />
  )
}

function NavigationMenuItem({ ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" {...props} />
}

const navigationMenuTriggerStyle = cva(
  "group inline-flex h-9 w-max items-center justify-center gap-1 rounded-[var(--radius-control)] px-3 text-base font-medium outline-none transition-[color,background-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-accent hover:text-accent-foreground focus:bg-accent focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-primary/10 data-[state=open]:text-brand-700 dark:data-[state=open]:text-brand-300 data-[active=true]:bg-primary/10 data-[active=true]:text-brand-700 dark:data-[active=true]:text-brand-300",
)

function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger data-slot="navigation-menu-trigger" className={cn(navigationMenuTriggerStyle(), "group", className)} {...props}>
      {children}
      <AltArrowDownIcon className="size-3 transition-transform duration-[var(--motion-base)] ease-[var(--ease-brand)] group-data-[state=open]:rotate-180 motion-reduce:transition-none" aria-hidden />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "top-0 left-0 w-full p-2 md:absolute md:w-auto font-ui",
        "motion-safe:data-[motion^=from-]:animate-in motion-safe:data-[motion^=to-]:animate-out motion-safe:data-[motion^=from-]:fade-in motion-safe:data-[motion^=to-]:fade-out",
        className,
      )}
      {...props}
    />
  )
}

function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex flex-col gap-1 rounded-[var(--radius-item)] p-2 text-base outline-none transition-colors duration-[var(--motion-fast)]",
        "hover:bg-accent focus:bg-accent focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)",
        "data-[active=true]:bg-primary/10 data-[active=true]:text-brand-700 dark:data-[active=true]:text-brand-300",
        className,
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div className="absolute top-full left-0 flex justify-center">
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full origin-[top_center] overflow-hidden",
          "rounded-[var(--radius-panel)] surface-glass md:w-[var(--radix-navigation-menu-viewport-width)]",
          "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=closed]:animate-out",
          className,
        )}
        {...props}
      />
    </div>
  )
}

function NavigationMenuIndicator({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn("top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=hidden]:fade-out", className)}
      {...props}
    >
      <div className="relative top-[60%] size-2 rotate-45 rounded-tl-[var(--radius-control)] bg-border" />
    </NavigationMenuPrimitive.Indicator>
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
}
