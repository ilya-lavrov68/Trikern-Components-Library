"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Circle, Minus } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * DropdownMenu — контекстное меню на Radix.
 *
 *   <DropdownMenu>
 *     <DropdownMenuTrigger asChild><Button>Действия</Button></DropdownMenuTrigger>
 *     <DropdownMenuContent align="end">
 *       <DropdownMenuLabel>Проект</DropdownMenuLabel>
 *       <DropdownMenuItem>Открыть</DropdownMenuItem>
 *       <DropdownMenuSeparator />
 *       <DropdownMenuItem variant="destructive">Удалить</DropdownMenuItem>
 *     </DropdownMenuContent>
 *   </DropdownMenu>
 *
 * Что даёт Radix: навигация стрелками и с клавиатуры по первым буквам,
 * Home/End, typeahead, возврат фокуса на триггер, Portal с collision-aware
 * позиционированием. Esc закрывает, клик вне — тоже.
 *
 * keyboardShortcut — только отображение («⌘K»): реальную комбинацию
 * вешайте сами, иначе в проекте будет несколько обработчиков на одну клавишу.
 */
const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
const DropdownMenuGroup = DropdownMenuPrimitive.Group;
const DropdownMenuPortal = DropdownMenuPrimitive.Portal;
const DropdownMenuSub = DropdownMenuPrimitive.Sub;
const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;
/**
 * Пункт меню: подсветка появляется мгновенно (instant), потому что курсор
 * в меню двигается быстро и запаздывание читается как «залипание».
 */
const itemBase = [
    // Высота 28px = 6+20+6, а не 36: text-base у нас 14px с интерлиньяжем 24px
    // (в shadcn это 16px/20px, откуда и брался py-1.5). Пункт меню — компактный
    // контрол: он должен вставать в один ряд с кнопками размера sm, а не
    // возвышаться над ними на 4px.
    "relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1",
    "text-base leading-5 outline-none select-none",
    "transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]",
    "focus:bg-accent focus:text-accent-foreground",
    "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
];
function DropdownMenuContent({ className, sideOffset = 6, ...props }) {
    return (_jsx(DropdownMenuPrimitive.Portal, { children: _jsx(DropdownMenuPrimitive.Content, { "data-slot": "dropdown-menu-content", sideOffset: sideOffset, className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[10rem] overflow-y-auto overflow-x-hidden scrollbar-thin", "font-ui", 
            // Радиус панели: меню, диалог и панель — одна поверхность одного
            // уровня. 12px у меню рядом с 20px у диалога читались как
            // компоненты из разных библиотек.
            "rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-1 text-foreground", "origin-[var(--radix-dropdown-menu-content-transform-origin)]", 
            // Меню — прямой отклик на клик: вход fast, выход instant.
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98]", "data-[state=open]:duration-[var(--motion-fast)] data-[state=open]:ease-[var(--ease-brand)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98]", "data-[state=closed]:duration-[var(--motion-instant)]", "motion-reduce:animate-none", className), ...props }) }));
}
function DropdownMenuItem({ className, inset, variant = "default", ...props }) {
    return (_jsx(DropdownMenuPrimitive.Item, { "data-slot": "dropdown-menu-item", "data-variant": variant, className: cn(itemBase, inset && "pl-8", variant === "destructive" && "text-destructive focus:bg-destructive/15 focus:text-destructive", className), ...props }));
}
function DropdownMenuCheckboxItem({ className, children, checked, ...props }) {
    return (_jsxs(DropdownMenuPrimitive.CheckboxItem, { "data-slot": "dropdown-menu-checkbox-item", checked: checked, className: cn(itemBase, "pr-2 pl-8", className), ...props, children: [_jsx("span", { className: "absolute left-2 flex size-3.5 items-center justify-center", children: _jsx(DropdownMenuPrimitive.ItemIndicator, { children: checked === "indeterminate" ? _jsx(Minus, { className: "size-3.5" }) : _jsx(Check, { className: "size-3.5" }) }) }), children] }));
}
function DropdownMenuRadioItem({ className, children, ...props }) {
    return (_jsxs(DropdownMenuPrimitive.RadioItem, { "data-slot": "dropdown-menu-radio-item", className: cn(itemBase, "pr-2 pl-8", className), ...props, children: [_jsx("span", { className: "absolute left-2 flex size-3.5 items-center justify-center", children: _jsx(DropdownMenuPrimitive.ItemIndicator, { children: _jsx(Circle, { className: "size-2 fill-current stroke-none" }) }) }), children] }));
}
function DropdownMenuLabel({ className, inset, ...props }) {
    return (_jsx(DropdownMenuPrimitive.Label, { "data-slot": "dropdown-menu-label", className: cn("px-2 py-1.5 text-micro font-bold text-muted-foreground uppercase", inset && "pl-8", className), ...props }));
}
function DropdownMenuSeparator({ className, ...props }) {
    return (_jsx(DropdownMenuPrimitive.Separator, { "data-slot": "dropdown-menu-separator", className: cn("-mx-1 my-1 h-px bg-border", className), ...props }));
}
/** Только подпись комбинации; обработчик клавиш вешайте на своём уровне. */
function DropdownMenuShortcut({ className, ...props }) {
    return (_jsx("span", { "data-slot": "dropdown-menu-shortcut", 
        // Без tracking-widest: разрядка на «⌘O» набирает лишние 1.2px на пару
        // символов и читается как разъехавшийся текст. Цифры — табличные,
        // чтобы ⌘1 и ⌘8 стояли друг под другом.
        className: cn("ml-auto font-ui text-micro tabular-nums text-muted-foreground", className), ...props }));
}
function DropdownMenuSubTrigger({ className, inset, children, ...props }) {
    return (_jsxs(DropdownMenuPrimitive.SubTrigger, { "data-slot": "dropdown-menu-sub-trigger", className: cn(itemBase, "data-[state=open]:bg-accent", inset && "pl-8", className), ...props, children: [children, _jsx(ChevronRight, { className: "ml-auto size-4" })] }));
}
function DropdownMenuSubContent({ className, ...props }) {
    return (_jsx(DropdownMenuPrimitive.SubContent, { "data-slot": "dropdown-menu-sub-content", className: cn("z-50 min-w-[8rem] overflow-hidden rounded-[var(--radius-panel)] border border-border", "bg-[var(--surface-container)] p-1 text-foreground", "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98]", "data-[state=open]:duration-[var(--motion-fast)] data-[state=open]:ease-[var(--ease-brand)]", "motion-reduce:animate-none", className), ...props }));
}
export { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger, };