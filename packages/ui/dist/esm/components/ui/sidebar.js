"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { PanelLeft } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Button } from "./button.js";
const SidebarContext = React.createContext(null);
function useSidebar() {
    const context = React.useContext(SidebarContext);
    if (!context)
        throw new Error("useSidebar должен вызываться внутри <SidebarProvider />");
    return context;
}
function SidebarProvider({ defaultOpen = true, className, children, ...props }) {
    const [open, setOpen] = React.useState(defaultOpen);
    const [openMobile, setOpenMobile] = React.useState(false);
    const isMobile = false;
    const toggle = React.useCallback(() => setOpen((v) => !v), []);
    return (_jsx(SidebarContext.Provider, { value: { open, setOpen, openMobile, setOpenMobile, isMobile, toggle }, children: _jsx("div", { "data-slot": "sidebar-wrapper", "data-state": open ? "expanded" : "collapsed", className: cn("flex min-h-svh w-full", className), ...props, children: children }) }));
}
function Sidebar({ className, children, ...props }) {
    const { open } = useSidebar();
    return (_jsx("aside", { "data-slot": "sidebar", "data-state": open ? "expanded" : "collapsed", "data-collapsible": open ? undefined : "", className: cn(
        // Ширина — единственное, что анимируется: base, чтобы сворачивание
        // читалось как движение панели, а не как подмена кадра.
        "flex h-svh shrink-0 flex-col border-r bg-[var(--surface-container)] transition-[width] duration-[var(--motion-base)] ease-[var(--ease-brand)]", "motion-reduce:transition-none", open ? "w-60" : "w-14", className), ...props, children: children }));
}
function SidebarTrigger({ className, ...props }) {
    const { toggle } = useSidebar();
    return (_jsx(Button, { variant: "ghost", size: "icon", onClick: toggle, "aria-label": "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043C\u0435\u043D\u044E", className: cn("size-8", className), ...props, children: _jsx(PanelLeft, { className: "size-4" }) }));
}
function SidebarInset({ className, ...props }) {
    return _jsx("main", { "data-slot": "sidebar-inset", className: cn("relative flex min-w-0 flex-1 flex-col", className), ...props });
}
function SidebarHeader({ className, ...props }) {
    return _jsx("div", { "data-slot": "sidebar-header", className: cn("flex h-14 items-center gap-2 border-b px-3", className), ...props });
}
function SidebarContent({ className, ...props }) {
    return _jsx("div", { "data-slot": "sidebar-content", className: cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto p-2", className), ...props });
}
function SidebarFooter({ className, ...props }) {
    return _jsx("div", { "data-slot": "sidebar-footer", className: cn("flex flex-col gap-2 border-t p-2", className), ...props });
}
function SidebarGroup({ className, ...props }) {
    return _jsx("div", { "data-slot": "sidebar-group", className: cn("flex flex-col gap-1", className), ...props });
}
function SidebarGroupLabel({ className, ...props }) {
    const { open } = useSidebar();
    return (_jsx("div", { "data-slot": "sidebar-group-label", className: cn("px-2 py-1 text-xs font-medium text-muted-foreground", !open && "sr-only", className), ...props }));
}
function SidebarMenu({ className, ...props }) {
    return _jsx("ul", { "data-slot": "sidebar-menu", className: cn("flex w-full flex-col gap-0.5", className), ...props });
}
function SidebarMenuItem({ className, ...props }) {
    return _jsx("li", { "data-slot": "sidebar-menu-item", className: cn("relative", className), ...props });
}
function SidebarMenuButton({ className, isActive, asChild, ...props }) {
    const { open } = useSidebar();
    return (_jsx("button", { "data-slot": "sidebar-menu-button", "data-active": isActive, className: cn("flex h-8 w-full items-center gap-2 overflow-hidden rounded-[var(--radius-item)] px-2 text-sm transition-colors duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "hover:bg-accent hover:text-accent-foreground", "focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", "data-[active=true]:bg-primary/10 data-[active=true]:font-medium data-[active=true]:text-primary", "disabled:pointer-events-none disabled:opacity-50", "[&_svg]:size-4 [&_svg]:shrink-0", !open && "justify-center px-0", className), ...props }));
}
function SidebarMenuBadge({ className, ...props }) {
    const { open } = useSidebar();
    return (_jsx("span", { "data-slot": "sidebar-menu-badge", className: cn("ml-auto rounded-full bg-primary px-1.5 text-[0.6875rem] font-medium text-primary-foreground tabular-nums", !open && "sr-only", className), ...props }));
}
function SidebarSeparator({ className, ...props }) {
    return _jsx("div", { "data-slot": "sidebar-separator", role: "separator", className: cn("my-1 h-px bg-border", className), ...props });
}
export { Sidebar, SidebarContent, SidebarContext, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarSeparator, SidebarTrigger, useSidebar, };