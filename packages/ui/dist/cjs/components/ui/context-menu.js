"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContextMenuTrigger = exports.ContextMenuSub = exports.ContextMenuRadioGroup = exports.ContextMenuPortal = exports.ContextMenuGroup = exports.ContextMenu = void 0;
exports.ContextMenuCheckboxItem = ContextMenuCheckboxItem;
exports.ContextMenuContent = ContextMenuContent;
exports.ContextMenuItem = ContextMenuItem;
exports.ContextMenuLabel = ContextMenuLabel;
exports.ContextMenuRadioItem = ContextMenuRadioItem;
exports.ContextMenuSeparator = ContextMenuSeparator;
exports.ContextMenuShortcut = ContextMenuShortcut;
exports.ContextMenuSubContent = ContextMenuSubContent;
exports.ContextMenuSubTrigger = ContextMenuSubTrigger;
const jsx_runtime_1 = require("react/jsx-runtime");
const ContextMenuPrimitive = require("@radix-ui/react-context-menu");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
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
exports.ContextMenu = ContextMenu;
const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
exports.ContextMenuTrigger = ContextMenuTrigger;
const ContextMenuGroup = ContextMenuPrimitive.Group;
exports.ContextMenuGroup = ContextMenuGroup;
const ContextMenuPortal = ContextMenuPrimitive.Portal;
exports.ContextMenuPortal = ContextMenuPortal;
const ContextMenuSub = ContextMenuPrimitive.Sub;
exports.ContextMenuSub = ContextMenuSub;
const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;
exports.ContextMenuRadioGroup = ContextMenuRadioGroup;
function ContextMenuSubTrigger({ className, inset, children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(ContextMenuPrimitive.SubTrigger, { "data-slot": "context-menu-sub-trigger", className: (0, utils_1.cn)("flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none", "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent", inset && "pl-8", className), ...props, children: [children, (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronRight, { className: "ml-auto size-4" })] }));
}
function ContextMenuSubContent({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ContextMenuPrimitive.SubContent, { "data-slot": "context-menu-sub-content", className: (0, utils_1.cn)("z-50 min-w-[8rem] overflow-hidden rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-1 text-foreground", className), ...props }));
}
function ContextMenuContent({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ContextMenuPrimitive.Portal, { children: (0, jsx_runtime_1.jsx)(ContextMenuPrimitive.Content, { "data-slot": "context-menu-content", className: (0, utils_1.cn)("z-50 max-h-[var(--radix-context-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden font-ui scrollbar-thin", "rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-1 text-foreground", "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:slide-in-from-top-1", "motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-[0.98]", "motion-safe:data-[state=closed]:duration-[var(--motion-instant)] motion-reduce:animate-none", className), ...props }) }));
}
function ContextMenuItem({ className, inset, variant = "default", ...props }) {
    return ((0, jsx_runtime_1.jsx)(ContextMenuPrimitive.Item, { "data-slot": "context-menu-item", "data-variant": variant, className: (0, utils_1.cn)("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none", "focus:bg-accent focus:text-accent-foreground", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10", "[&_svg:not([class*='size-'])]:size-4", inset && "pl-8", className), ...props }));
}
function ContextMenuCheckboxItem({ className, children, checked, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(ContextMenuPrimitive.CheckboxItem, { "data-slot": "context-menu-checkbox-item", className: (0, utils_1.cn)("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-2 pl-8 text-base leading-5 outline-none select-none", "focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className), checked: checked, ...props, children: [(0, jsx_runtime_1.jsx)("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: (0, jsx_runtime_1.jsx)(ContextMenuPrimitive.ItemIndicator, { children: (0, jsx_runtime_1.jsx)(lucide_react_1.Check, { className: "size-4" }) }) }), children] }));
}
function ContextMenuRadioItem({ className, children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(ContextMenuPrimitive.RadioItem, { "data-slot": "context-menu-radio-item", className: (0, utils_1.cn)("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-2 pl-8 text-base leading-5 outline-none select-none", "focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className), ...props, children: [(0, jsx_runtime_1.jsx)("span", { className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center", children: (0, jsx_runtime_1.jsx)(ContextMenuPrimitive.ItemIndicator, { children: (0, jsx_runtime_1.jsx)(lucide_react_1.Circle, { className: "size-2 fill-current" }) }) }), children] }));
}
function ContextMenuLabel({ className, inset, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ContextMenuPrimitive.Label, { "data-slot": "context-menu-label", className: (0, utils_1.cn)("px-2 py-1.5 text-micro font-medium text-muted-foreground", inset && "pl-8", className), ...props }));
}
function ContextMenuSeparator({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)(ContextMenuPrimitive.Separator, { "data-slot": "context-menu-separator", className: (0, utils_1.cn)("-mx-1 my-1 h-px bg-border", className), ...props });
}
function ContextMenuShortcut({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("span", { "data-slot": "context-menu-shortcut", className: (0, utils_1.cn)("ml-auto font-mono text-micro tabular-nums text-muted-foreground", className), ...props });
}