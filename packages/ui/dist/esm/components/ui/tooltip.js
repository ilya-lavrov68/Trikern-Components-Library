"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "../../lib/utils.js";
/**
 * Tooltip — подсказка на Radix (Portal, collision-aware позиционирование).
 * Появляется и по hover, и по keyboard-focus; закрывается по Esc.
 * Задержки настраиваются через TooltipProvider (delayDuration).
 */
const TooltipProvider = TooltipPrimitive.Provider;
const Tooltip = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;
function TooltipContent({ className, sideOffset = 6, children, ...props }) {
    return (_jsx(TooltipPrimitive.Portal, { children: _jsx(TooltipPrimitive.Content, { "data-slot": "tooltip-content", sideOffset: sideOffset, className: cn("z-50 w-fit max-w-xs rounded-[var(--radius-badge,var(--radius-micro))] px-2.5 py-1.5 font-ui", "bg-[var(--on-dark)] text-xs font-medium text-[var(--ink)] shadow-md", "motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95", className), ...props, children: children }) }));
}
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
//# sourceMappingURL=tooltip.js.map