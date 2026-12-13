"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TooltipTrigger = exports.TooltipProvider = exports.Tooltip = void 0;
exports.TooltipContent = TooltipContent;
const jsx_runtime_1 = require("react/jsx-runtime");
const TooltipPrimitive = require("@radix-ui/react-tooltip");
const utils_1 = require("../../lib/utils.js");
/**
 * Tooltip — подсказка на Radix (Portal, collision-aware позиционирование).
 *
 * Появляется по hover и по keyboard-focus, закрывается по Esc. Задержку
 * задаёт TooltipProvider (delayDuration): 300–500 мс — рабочий диапазон,
 * иначе подсказки начинают мешать.
 *
 * Появление короткое (fast) и без отскока: это подсказка, а не событие.
 */
const TooltipProvider = TooltipPrimitive.Provider;
exports.TooltipProvider = TooltipProvider;
const Tooltip = TooltipPrimitive.Root;
exports.Tooltip = Tooltip;
const TooltipTrigger = TooltipPrimitive.Trigger;
exports.TooltipTrigger = TooltipTrigger;
function TooltipContent({ className, sideOffset = 6, children, ...props }) {
    return ((0, jsx_runtime_1.jsx)(TooltipPrimitive.Portal, { children: (0, jsx_runtime_1.jsx)(TooltipPrimitive.Content, { "data-slot": "tooltip-content", sideOffset: sideOffset, className: (0, utils_1.cn)("z-50 w-fit max-w-xs rounded-[var(--radius-badge,var(--radius-micro))] px-2.5 py-1.5 font-ui", "bg-[var(--on-dark)] text-micro font-medium text-[var(--ink)] shadow-md", "animate-in fade-in-0 zoom-in-[0.97] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:duration-[var(--motion-instant)]", "motion-reduce:animate-none", className), ...props, children: children }) }));
}