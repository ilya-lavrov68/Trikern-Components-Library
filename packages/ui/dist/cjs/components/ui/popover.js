"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Popover = void 0;
exports.PopoverAnchor = PopoverAnchor;
exports.PopoverContent = PopoverContent;
exports.PopoverTrigger = PopoverTrigger;
const jsx_runtime_1 = require("react/jsx-runtime");
const PopoverPrimitive = require("@radix-ui/react-popover");
const utils_1 = require("../../lib/utils.js");
/**
 * Popover — всплывающая панель с произвольным содержимым.
 *
 *   <Popover>
 *     <PopoverTrigger asChild><Button>Открыть</Button></PopoverTrigger>
 *     <PopoverContent align="start">…</PopoverContent>
 *   </Popover>
 *
 * Отличия от Tooltip: focusable, живёт до явного закрытия, внутри можно
 * держать форму или меню. Отличия от Select: содержимое любое.
 *
 * Позиционирование — Popper: Radix сам переворачивает панель у края экрана
 * и держит её в вьюпорте (avail-width/height). Esc и клик вне закрывают.
 * По клику вне фокус возвращается на триггер сам.
 */
const Popover = PopoverPrimitive.Root;
exports.Popover = Popover;
function PopoverTrigger({ ...props }) {
    return (0, jsx_runtime_1.jsx)(PopoverPrimitive.Trigger, { "data-slot": "popover-trigger", ...props });
}
function PopoverAnchor({ ...props }) {
    return (0, jsx_runtime_1.jsx)(PopoverPrimitive.Anchor, { "data-slot": "popover-anchor", ...props });
}
function PopoverContent({ className, align = "center", sideOffset = 6, ...props }) {
    return ((0, jsx_runtime_1.jsx)(PopoverPrimitive.Portal, { children: (0, jsx_runtime_1.jsx)(PopoverPrimitive.Content, { "data-slot": "popover-content", align: align, sideOffset: sideOffset, className: (0, utils_1.cn)("font-ui", "z-50 w-72 origin-[var(--radix-popover-content-transform-origin)]", "rounded-[var(--radius-card,var(--radius-item))] border border-border bg-[var(--surface-container)] p-4 text-foreground", "outline-none", "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=open]:zoom-in-95", "motion-safe:duration-[var(--motion-fast)] motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:data-[state=closed]:zoom-out-95", "motion-safe:data-[side=bottom]:slide-in-from-top-2 motion-safe:data-[side=top]:slide-in-from-bottom-2", "motion-safe:data-[side=left]:slide-in-from-right-2 motion-safe:data-[side=right]:slide-in-from-left-2", className), ...props }) }));
}