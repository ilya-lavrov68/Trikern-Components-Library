"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "@solar-icons/react/linear"

import { cn } from "../../lib/utils"
import { Button } from "./button"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "./sheet"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip"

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
 * На десктопе сворачивается в иконки (collapsible="icon", по умолчанию) или
 * уезжает целиком (collapsible="offcanvas"); на узком экране (<768px) та же
 * навигация выезжает как Sheet. Состояние живёт в SidebarProvider и доступно
 * через useSidebar; Cmd/Ctrl+B переключает панель, как в редакторах.
 *
 * Главное: в свёрнутом виде подписи остаются в DOM (их читает скринридер),
 * а при наведении на пункт с пропом `tooltip` всплывает подсказка — иначе
 * иконка без текста нечитаема. Подпись пункта оборачивайте в <span>:
 * без обёртки её нечем спрятать визуально, не потеряв для скринридера.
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

/** Узкий экран: до 768px панель не помещается рядом с контентом. */
const MOBILE_BREAKPOINT = 768

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false)
  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const sync = () => setIsMobile(mql.matches)
    sync()
    mql.addEventListener("change", sync)
    return () => mql.removeEventListener("change", sync)
  }, [])
  return isMobile
}

function SidebarProvider({
  defaultOpen = true,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen)
  const [openMobile, setOpenMobile] = React.useState(false)
  const isMobile = useIsMobile()
  const toggle = React.useCallback(() => {
    if (isMobile) setOpenMobile((v) => !v)
    else setOpen((v) => !v)
  }, [isMobile])

  // Cmd/Ctrl+B — привычка из редакторов и Figma. Клавишу не забираем,
  // если фокус в поле ввода: там B — буква, а не команда.
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey)) return
      const target = event.target as HTMLElement | null
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
      event.preventDefault()
      toggle()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [toggle])

  const value = React.useMemo(
    () => ({ open, setOpen, openMobile, setOpenMobile, isMobile, toggle }),
    [open, openMobile, isMobile, toggle],
  )

  return (
    <SidebarContext.Provider value={value}>
      {/* Провайдер подсказок здесь, чтобы свёрнутые пункты работали без
          обёртки у потребителя: задержка — 400 мс, как у Tooltip по умолчанию. */}
      <TooltipProvider delayDuration={400}>
        <div
          data-slot="sidebar-wrapper"
          data-state={isMobile ? (openMobile ? "expanded" : "collapsed") : open ? "expanded" : "collapsed"}
          className={cn("flex min-h-svh w-full", className)}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  )
}

function Sidebar({
  className,
  children,
  side = "left",
  collapsible = "icon",
  ...props
}: React.ComponentProps<"aside"> & {
  side?: "left" | "right"
  /** icon — сворачивается в колонку иконок; offcanvas — уезжает целиком. */
  collapsible?: "icon" | "offcanvas"
}) {
  const { open, isMobile, openMobile, setOpenMobile } = useSidebar()

  // На мобильном та же навигация — в Sheet: ловушка фокуса, Esc, клик по
  // подложке и возврат фокуса уже есть у Radix Dialog, дублировать нечего.
  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          data-slot="sidebar"
          data-mobile="true"
          side={side}
          className={cn(
            "w-[min(18rem,100%)] border-0 bg-[var(--surface-container)] p-0 sm:max-w-none",
            className,
          )}
          showCloseButton={false}
        >
          <SheetTitle className="sr-only">Навигация</SheetTitle>
          <SheetDescription className="sr-only">Разделы приложения</SheetDescription>
          <div className="flex h-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <aside
      data-slot="sidebar"
      data-state={open ? "expanded" : "collapsed"}
      data-collapsible={open ? undefined : collapsible}
      className={cn(
        // Ширина — единственное, что анимируется: base, чтобы сворачивание
        // читалось как движение панели, а не как подмена кадра.
        "flex h-svh shrink-0 flex-col bg-[var(--surface-container)] transition-[width] duration-[var(--motion-base)] ease-[var(--ease-brand)]",
        "motion-reduce:transition-none",
        side === "left" ? "border-r border-border" : "border-l border-border",
        open ? "w-60" : collapsible === "offcanvas" ? "w-0 overflow-hidden border-0" : "w-14",
        className,
      )}
      {...props}
    >
      {children}
    </aside>
  )
}

function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { toggle, open, isMobile, openMobile } = useSidebar()
  const expanded = isMobile ? openMobile : open
  return (
    <Button
      variant="ghost"
      size="icon"
      data-slot="sidebar-trigger"
      onClick={(event) => {
        toggle()
        onClick?.(event)
      }}
      aria-expanded={expanded}
      aria-label={expanded ? "Свернуть боковую панель" : "Развернуть боковую панель"}
      className={cn("size-8", className)}
      {...props}
    >
      {expanded ? <PanelLeftCloseIcon className="size-4" /> : <PanelLeftOpenIcon className="size-4" />}
    </Button>
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return <main data-slot="sidebar-inset" className={cn("relative flex min-w-0 flex-1 flex-col", className)} {...props} />
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  const { open, isMobile } = useSidebar()
  const expanded = open || isMobile
  return (
    <div
      data-slot="sidebar-header"
      className={cn(
        "flex h-14 shrink-0 items-center gap-2 border-b border-border",
        expanded ? "px-3" : "justify-center px-2",
        className,
      )}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-content" className={cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-2", className)} {...props} />
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-footer" className={cn("flex flex-col gap-2 border-t border-border p-2", className)} {...props} />
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" className={cn("flex flex-col gap-1", className)} {...props} />
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  const { open, isMobile } = useSidebar()
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn("px-2 py-1.5 text-micro font-medium text-muted-foreground", !open && !isMobile && "sr-only", className)}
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
  tooltip,
  ...props
}: React.ComponentProps<"button"> & {
  isActive?: boolean
  asChild?: boolean
  /** Подсказка в свёрнутом виде: иконка без подписи нечитаема. */
  tooltip?: string
}) {
  const { open, isMobile } = useSidebar()
  const expanded = open || isMobile
  const Comp = asChild ? Slot : "button"
  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-active={isActive}
      // type="button" только у настоящей кнопки: у Slot это был бы лишний
      // атрибут на <a> из asChild.
      {...(asChild ? {} : { type: "button" as const })}
      className={cn(
        "flex h-8 w-full items-center gap-2 overflow-hidden rounded-[var(--radius-item)] px-2 text-base transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
        "hover:bg-accent hover:text-accent-foreground",
        "focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color) focus-visible:outline-none",
        "data-[active=true]:bg-primary/10 data-[active=true]:font-medium data-[active=true]:text-brand-700 dark:data-[active=true]:text-brand-300",
        "disabled:pointer-events-none disabled:opacity-50",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        // Свёрнутый пункт: подпись (обёрнутая в <span>) уходит в sr-only —
        // скринридер её читает, а глаз видит иконку по центру. Бейдж
        // (data-slot) прячется сам и под правило не попадает.
        !expanded && "justify-center px-0 [&>span:not([data-slot])]:sr-only",
        className,
      )}
      {...props}
    />
  )
  if (expanded || !tooltip) return button
  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" align="center">
        {tooltip}
      </TooltipContent>
    </Tooltip>
  )
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"span">) {
  const { open, isMobile } = useSidebar()
  return (
    <span
      data-slot="sidebar-menu-badge"
      className={cn(
        "ml-auto rounded-full bg-secondary px-1.5 text-nano font-medium text-secondary-foreground tabular-nums",
        !open && !isMobile && "sr-only",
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
