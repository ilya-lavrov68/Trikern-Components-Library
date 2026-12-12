"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * Checkbox — флажок на Radix.
 * indeterminate поддерживается («частично выбрано» в древовидных списках):
 *   <Checkbox checked="indeterminate" />
 * Фокус-кольцо видно с клавиатуры, клик по label с htmlFor переключает флажок.
 */
function Checkbox({ className, ...props }) {
    return (_jsx(CheckboxPrimitive.Root, { "data-slot": "checkbox", className: cn("peer size-4 shrink-0 rounded-[var(--radius-badge,var(--radius-micro))] border border-input shadow-xs outline-none", "bg-background motion-safe:transition-[color,box-shadow,background-color]", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "disabled:cursor-not-allowed disabled:opacity-50", "aria-invalid:border-destructive aria-invalid:ring-destructive/20", "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground", className), ...props, children: _jsx(CheckboxPrimitive.Indicator, { "data-slot": "checkbox-indicator", className: "flex items-center justify-center text-current", children: props.checked === "indeterminate" ? _jsx(Minus, { className: "size-3.5" }) : _jsx(Check, { className: "size-3.5" }) }) }));
}
export { Checkbox };
//# sourceMappingURL=checkbox.js.map