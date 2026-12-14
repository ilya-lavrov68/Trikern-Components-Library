"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as MenubarPrimitive from "@radix-ui/react-menubar";
import { Check, ChevronRight, Circle } from "lucide-react";
import { cn } from "../../lib/utils.js";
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
function Menubar({ className, ...props }) {
    return (_jsx(MenubarPrimitive.Root, { "data-slot": "menubar", className: cn("flex h-9 items-center gap-1 rounded-[var(--radius-control)] border border-border bg-card p-1", className), ...props }));
}
function MenubarMenu({ ...props }) {
    return _jsx(MenubarPrimitive.Menu, { "data-slot": "menubar-menu", ...props });
}
function MenubarGroup({ ...props }) {
    return _jsx(MenubarPrimitive.Group, { "data-slot": "menubar-group", ...props });
}
function MenubarPortal({ ...props }) {
    return _jsx(MenubarPrimitive.Portal, { "data-slot": "menubar-portal", ...props });
}
function MenubarRadioGroup({ ...props }) {
    return _jsx(MenubarPrimitive.RadioGroup, { "data-slot": "menubar-radio-group", ...props });
}
function MenubarTrigger({ className, ...props }) {
    return (_jsx(MenubarPrimitive.Trigger, { "data-slot": "menubar-trigger", className: cn("flex cursor-pointer items-center rounded-[var(--radius-control)] px-2 py-1 text-base font-medium outline-none select-none", "focus:bg-accent data-[state=open]:bg-accent", className), ...props }));
}
function MenubarContent({ className, align = "start", alignOffset = -4, sideOffset = 6, ...props }) {
    return (_jsx(MenubarPortal, { children: _jsx(MenubarPrimitive.Content, { "data-slot": "menubar-content", align: align, alignOffset: alignOffset, sideOffset: sideOffset, className: cn("z-50 min-w-[12rem] overflow-hidden rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-1 text-foreground font-ui", className), ...props }) }));
}
function MenubarItem({ className, inset, variant = "default", ...props }) {
    return (_jsx(MenubarPrimitive.Item, { "data-slot": "menubar-item", "data-variant": variant, className: cn("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]", "focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "data-[variant=destructive]:text-destructive", inset && "pl-8", className), ...props }));
}
function MenubarCheckboxItem({ className, children, checked, ...props }) {
    return (_jsxs(MenubarPrimitive.CheckboxItem, { "data-slot": "menubar-checkbox-item", className: cn("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-2 pl-8 text-base leading-5 outline-none select-none transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]", "focus:bg-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className), checked: checked, ...props, children: [_jsx("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: _jsx(MenubarPrimitive.ItemIndicator, { children: _jsx(Check, { className: "size-4" }) }) }), children] }));
}
function MenubarRadioItem({ className, children, ...props }) {
    return (_jsxs(MenubarPrimitive.RadioItem, { "data-slot": "menubar-radio-item", className: cn("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-2 pl-8 text-base leading-5 outline-none select-none transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]", "focus:bg-accent data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className), ...props, children: [_jsx("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: _jsx(MenubarPrimitive.ItemIndicator, { children: _jsx(Circle, { className: "size-2 fill-current" }) }) }), children] }));
}
function MenubarLabel({ className, inset, ...props }) {
    return _jsx(MenubarPrimitive.Label, { "data-slot": "menubar-label", className: cn("px-2 py-1.5 text-micro font-medium text-muted-foreground", inset && "pl-8", className), ...props });
}
function MenubarSeparator({ className, ...props }) {
    return _jsx(MenubarPrimitive.Separator, { "data-slot": "menubar-separator", className: cn("-mx-1 my-1 h-px bg-border", className), ...props });
}
function MenubarShortcut({ className, ...props }) {
    return _jsx("span", { "data-slot": "menubar-shortcut", className: cn("ml-auto font-mono text-micro tabular-nums text-muted-foreground", className), ...props });
}
function MenubarSub({ ...props }) {
    return _jsx(MenubarPrimitive.Sub, { "data-slot": "menubar-sub", ...props });
}
function MenubarSubTrigger({ className, inset, children, ...props }) {
    return (_jsxs(MenubarPrimitive.SubTrigger, { "data-slot": "menubar-sub-trigger", className: cn("flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none", "focus:bg-accent data-[state=open]:bg-accent", inset && "pl-8", className), ...props, children: [children, _jsx(ChevronRight, { className: "ml-auto size-4" })] }));
}
function MenubarSubContent({ className, ...props }) {
    return (_jsx(MenubarPrimitive.SubContent, { "data-slot": "menubar-sub-content", className: cn("z-50 min-w-[8rem] overflow-hidden rounded-[var(--radius-item)] border border-border bg-[var(--surface-container)] p-1 text-foreground", className), ...props }));
}
export { Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMenu, MenubarPortal, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger, };