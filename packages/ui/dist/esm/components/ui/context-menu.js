"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { Check, ChevronRight, Circle } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * ContextMenu — меню по правому клику.
 *
 *   <ContextMenu>
 *     <ContextMenuTrigger className="rounded border border-dashed p-8">Правый клик</ContextMenuTrigger>
 *     <ContextMenuContent>
 *       <ContextMenuItem>Копировать</ContextMenuItem>
 *       <ContextMenuSeparator />
 *       <ContextMenuItem variant="destructive">Удалить</ContextMenuItem>
 *     </ContextMenuContent>
 *   </ContextMenu>
 *
 * Доступность: открывается и по Shift+F10 / клавише меню на клавиатуре —
 * это важно, иначе действие доступно только мышью. Radix берёт это на себя.
 *
 * Правило: всё, что есть в контекстном меню, должно быть доступно и другим
 * путём (кнопка, меню действий). Контекстное меню — ускорение, а не
 * единственный вход. На тач-устройствах долгий тап сработает, но
 * обнаружить его сложнее.
 */
const ContextMenu = ContextMenuPrimitive.Root;
const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
const ContextMenuGroup = ContextMenuPrimitive.Group;
const ContextMenuPortal = ContextMenuPrimitive.Portal;
const ContextMenuSub = ContextMenuPrimitive.Sub;
const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;
function ContextMenuSubTrigger({ className, inset, children, ...props }) {
    return (_jsxs(ContextMenuPrimitive.SubTrigger, { "data-slot": "context-menu-sub-trigger", className: cn("flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none", "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent", inset && "pl-8", className), ...props, children: [children, _jsx(ChevronRight, { className: "ml-auto size-4" })] }));
}
function ContextMenuSubContent({ className, ...props }) {
    return (_jsx(ContextMenuPrimitive.SubContent, { "data-slot": "context-menu-sub-content", className: cn("z-50 min-w-[8rem] overflow-hidden rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-1 text-foreground", className), ...props }));
}
function ContextMenuContent({ className, ...props }) {
    return (_jsx(ContextMenuPrimitive.Portal, { children: _jsx(ContextMenuPrimitive.Content, { "data-slot": "context-menu-content", className: cn("z-50 max-h-[var(--radix-context-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden font-ui scrollbar-thin", "rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-1 text-foreground", "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:slide-in-from-top-1", "motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-[0.98]", "motion-safe:data-[state=closed]:duration-[var(--motion-instant)] motion-reduce:animate-none", className), ...props }) }));
}
function ContextMenuItem({ className, inset, variant = "default", ...props }) {
    return (_jsx(ContextMenuPrimitive.Item, { "data-slot": "context-menu-item", "data-variant": variant, className: cn("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none", "focus:bg-accent focus:text-accent-foreground", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10", "[&_svg:not([class*='size-'])]:size-4", inset && "pl-8", className), ...props }));
}
function ContextMenuCheckboxItem({ className, children, checked, ...props }) {
    return (_jsxs(ContextMenuPrimitive.CheckboxItem, { "data-slot": "context-menu-checkbox-item", className: cn("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-2 pl-8 text-base leading-5 outline-none select-none", "focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className), checked: checked, ...props, children: [_jsx("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: _jsx(ContextMenuPrimitive.ItemIndicator, { children: _jsx(Check, { className: "size-4" }) }) }), children] }));
}
function ContextMenuRadioItem({ className, children, ...props }) {
    return (_jsxs(ContextMenuPrimitive.RadioItem, { "data-slot": "context-menu-radio-item", className: cn("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-2 pl-8 text-base leading-5 outline-none select-none", "focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className), ...props, children: [_jsx("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: _jsx(ContextMenuPrimitive.ItemIndicator, { children: _jsx(Circle, { className: "size-2 fill-current" }) }) }), children] }));
}
function ContextMenuLabel({ className, inset, ...props }) {
    return (_jsx(ContextMenuPrimitive.Label, { "data-slot": "context-menu-label", className: cn("px-2 py-1.5 text-micro font-medium text-muted-foreground", inset && "pl-8", className), ...props }));
}
function ContextMenuSeparator({ className, ...props }) {
    return _jsx(ContextMenuPrimitive.Separator, { "data-slot": "context-menu-separator", className: cn("-mx-1 my-1 h-px bg-border", className), ...props });
}
function ContextMenuShortcut({ className, ...props }) {
    return _jsx("span", { "data-slot": "context-menu-shortcut", className: cn("ml-auto font-mono text-micro tabular-nums text-muted-foreground", className), ...props });
}
export { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuPortal, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger, };