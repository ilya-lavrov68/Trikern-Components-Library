"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils.js";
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
function NavigationMenu({ className, children, viewport = true, ...props }) {
    return (_jsxs(NavigationMenuPrimitive.Root, { "data-slot": "navigation-menu", className: cn("relative flex max-w-max flex-1 items-center justify-center", className), ...props, children: [children, viewport && _jsx(NavigationMenuViewport, {})] }));
}
function NavigationMenuList({ className, ...props }) {
    return (_jsx(NavigationMenuPrimitive.List, { "data-slot": "navigation-menu-list", className: cn("group flex flex-1 list-none items-center justify-center gap-1", className), ...props }));
}
function NavigationMenuItem({ ...props }) {
    return _jsx(NavigationMenuPrimitive.Item, { "data-slot": "navigation-menu-item", ...props });
}
const navigationMenuTriggerStyle = cva("group inline-flex h-9 w-max items-center justify-center gap-1 rounded-[var(--radius-item)] px-3 text-base font-medium outline-none transition-[color,background-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:bg-accent hover:text-accent-foreground focus:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/45 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-accent/50 data-[active=true]:bg-accent/50");
function NavigationMenuTrigger({ className, children, ...props }) {
    return (_jsxs(NavigationMenuPrimitive.Trigger, { "data-slot": "navigation-menu-trigger", className: cn(navigationMenuTriggerStyle(), "group", className), ...props, children: [children, _jsx(ChevronDown, { className: "size-3 transition-transform duration-[var(--motion-base)] ease-[var(--ease-brand)] group-data-[state=open]:rotate-180 motion-reduce:transition-none", "aria-hidden": true })] }));
}
function NavigationMenuContent({ className, ...props }) {
    return (_jsx(NavigationMenuPrimitive.Content, { "data-slot": "navigation-menu-content", className: cn("top-0 left-0 w-full p-2 md:absolute md:w-auto font-ui", "motion-safe:data-[motion^=from-]:animate-in motion-safe:data-[motion^=to-]:animate-out motion-safe:data-[motion^=from-]:fade-in motion-safe:data-[motion^=to-]:fade-out", className), ...props }));
}
function NavigationMenuLink({ className, ...props }) {
    return (_jsx(NavigationMenuPrimitive.Link, { "data-slot": "navigation-menu-link", className: cn("flex flex-col gap-1 rounded-[var(--radius-item)] p-2 text-base outline-none transition-colors duration-[var(--motion-fast)]", "hover:bg-accent focus:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/45", "data-[active=true]:bg-accent/50", className), ...props }));
}
function NavigationMenuViewport({ className, ...props }) {
    return (_jsx("div", { className: "absolute top-full left-0 flex justify-center", children: _jsx(NavigationMenuPrimitive.Viewport, { "data-slot": "navigation-menu-viewport", className: cn("relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full origin-[top_center] overflow-hidden", "rounded-[var(--radius-card)] border bg-[var(--surface-container)] shadow-lg md:w-[var(--radix-navigation-menu-viewport-width)]", "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:zoom-in-90 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:zoom-out-90", className), ...props }) }));
}
function NavigationMenuIndicator({ className, ...props }) {
    return (_jsx(NavigationMenuPrimitive.Indicator, { "data-slot": "navigation-menu-indicator", className: cn("top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=hidden]:fade-out", className), ...props, children: _jsx("div", { className: "relative top-[60%] size-2 rotate-45 rounded-tl-sm bg-border" }) }));
}
export { NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport, navigationMenuTriggerStyle, };