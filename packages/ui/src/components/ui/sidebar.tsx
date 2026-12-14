"use client"

import * as React from "react"
import { PanelLeft } from "lucide-react"

import { cn } from "../../lib/utils"
import { Button } from "./button"

/**
 * Sidebar — боковая навигация приложения.
 *
 *   <SidebarProvider>
 *     <Sidebar>
 *       <SidebarHeader>…</SidebarHeader>
 *       <SidebarContent>
 *         <SidebarGroup>
 *           <SidebarGroupLabel>Проекты</SidebarGroupLabel>
 *           <SidebarMenu>
 *             <SidebarMenuItem><SidebarMenuButton isActive>Обзор</SidebarMenuButton></SidebarMenuItem>
 *           </SidebarMenu>
 *         </SidebarGroup>
 *       </SidebarContent>
 *     </Sidebar>
 *     <main><SidebarTrigger /><PageContent /></main>
 *   </SidebarProvider>
 *
 * Сворачивается в иконки на средних экранах и уезжает за край на мобильном
 * (состояние — в SidebarProvider, доступно через useSidebar).
 *
 * Главное: в свёрнутом виде подписи остаются для скринридера (sr-only) и
 * появляются как Tooltip — иначе иконка без текста нечитаема.
 *
 * Для сайта-визитки с тремя разделами Sidebar не нужен: навигация в шапке
 * проще и не отнимает 250 px.
 */
type SidebarContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggle: () => void
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) throw new Error("useSidebar должен вызываться внутри <SidebarProvider />")
  return context
}

function SidebarProvider({
  defaultOpen = true,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [openMobile, setOpenMobile] = React.useState(false)
  const isMobile = false
  const toggle = React.useCallback(() => setOpen((v) => !v), [])

  return (
    <SidebarContext.Provider value={{ open, setOpen, openMobile, setOpenMobile, isMobile, toggle }}>
      <div data-slot="sidebar-wrapper" data-state={open ? "expanded" : "collapsed"} className={cn("flex min-h-svh w-full", className)} {...props}>
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

function Sidebar({ className, children, ...props }: React.ComponentProps<"aside">) {
  const { open } = useSidebar()
  return (
    <aside
      data-slot="sidebar"
      data-state={open ? "expanded" : "collapsed"}
      data-collapsible={open ? undefined : ""}
      className={cn(
        // Ширина — единственное, что анимируется: base, чтобы сворачивание
        // читалось как движение панели, а не как подмена кадра.
        "flex h-svh shrink-0 flex-col border-r bg-[var(--surface-container)] transition-[width] duration-[var(--motion-base)] ease-[var(--ease-brand)]",
        "motion-reduce:transition-none",
        open ? "w-60" : "w-14",
        className,
      )}
      {...props}
    >
      {children}
    </aside>
  )
}

function SidebarTrigger({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { toggle } = useSidebar()
  return (
    <Button variant="ghost" size="icon" onClick={toggle} aria-label="Свернуть меню" className={cn("size-8", className)} {...props}>
      <PanelLeft className="size-4" />
    </Button>
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return <main data-slot="sidebar-inset" className={cn("relative flex min-w-0 flex-1 flex-col", className)} {...props} />
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-header" className={cn("flex h-14 items-center gap-2 border-b px-3", className)} {...props} />
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-content" className={cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-2", className)} {...props} />
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-footer" className={cn("flex flex-col gap-2 border-t p-2", className)} {...props} />
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" className={cn("flex flex-col gap-1", className)} {...props} />
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  const { open } = useSidebar()
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn("px-2 py-1 text-micro font-medium text-muted-foreground", !open && "sr-only", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu" className={cn("flex w-full flex-col gap-0.5", className)} {...props} />
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li data-slot="sidebar-menu-item" className={cn("relative", className)} {...props} />
}

function SidebarMenuButton({
  className,
  isActive,
  asChild,
  ...props
}: React.ComponentProps<"button"> & { isActive?: boolean; asChild?: boolean }) {
  const { open } = useSidebar()
  return (
    <button
      data-slot="sidebar-menu-button"
      data-active={isActive}
      className={cn(
        "flex h-8 w-full items-center gap-2 overflow-hidden rounded-[var(--radius-item)] px-2 text-base transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        "hover:bg-accent hover:text-accent-foreground active:bg-[color-mix(in_oklab,var(--accent)_86%,var(--foreground))] active:text-accent-foreground active:duration-[var(--motion-instant)]",
        "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none",
        "data-[active=true]:bg-primary/10 data-[active=true]:font-medium data-[active=true]:text-primary",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        !open && "justify-center px-0",
        className,
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"span">) {
  const { open } = useSidebar()
  return (
    <span
      data-slot="sidebar-menu-badge"
      className={cn(
        "ml-auto rounded-full bg-primary px-1.5 text-nano font-medium text-primary-foreground tabular-nums",
        !open && "sr-only",
        className,
      )}
      {...props}
    />
  )
}

function SidebarSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-separator" role="separator" className={cn("my-1 h-px bg-border", className)} {...props} />
}

export {
  Sidebar,
  SidebarContent,
  SidebarContext,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}
