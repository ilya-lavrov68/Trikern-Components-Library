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
 * Появляется и по hover, и по keyboard-focus; закрывается по Esc.
 * Задержки настраиваются через TooltipProvider (delayDuration).
 */
const TooltipProvider = TooltipPrimitive.Provider;
exports.TooltipProvider = TooltipProvider;
const Tooltip = TooltipPrimitive.Root;
exports.Tooltip = Tooltip;
const TooltipTrigger = TooltipPrimitive.Trigger;
exports.TooltipTrigger = TooltipTrigger;
function TooltipContent({ className, sideOffset = 6, children, ...props }) {
    return ((0, jsx_runtime_1.jsx)(TooltipPrimitive.Portal, { children: (0, jsx_runtime_1.jsx)(TooltipPrimitive.Content, { "data-slot": "tooltip-content", sideOffset: sideOffset, className: (0, utils_1.cn)("z-50 w-fit max-w-xs rounded-[var(--radius-badge,var(--radius-micro))] px-2.5 py-1.5 font-ui", "bg-[var(--on-dark)] text-xs font-medium text-[var(--ink)] shadow-md", "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95", className), ...props, children: children }) }));
}
//# sourceMappingURL=tooltip.js.map