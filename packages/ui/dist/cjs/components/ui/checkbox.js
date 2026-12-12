"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Checkbox = Checkbox;
const jsx_runtime_1 = require("react/jsx-runtime");
const CheckboxPrimitive = require("@radix-ui/react-checkbox");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * Checkbox — флажок на Radix.
 * indeterminate поддерживается («частично выбрано» в древовидных списках):
 *   <Checkbox checked="indeterminate" />
 * Фокус-кольцо видно с клавиатуры, клик по label с htmlFor переключает флажок.
 */
function Checkbox({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(CheckboxPrimitive.Root, { "data-slot": "checkbox", className: (0, utils_1.cn)("peer size-4 shrink-0 rounded-[var(--radius-badge,var(--radius-micro))] border border-input shadow-xs outline-none", "bg-background motion-safe:transition-[color,box-shadow,background-color]", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "disabled:cursor-not-allowed disabled:opacity-50", "aria-invalid:border-destructive aria-invalid:ring-destructive/20", "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground", className), ...props, children: (0, jsx_runtime_1.jsx)(CheckboxPrimitive.Indicator, { "data-slot": "checkbox-indicator", className: "flex items-center justify-center text-current", children: props.checked === "indeterminate" ? (0, jsx_runtime_1.jsx)(lucide_react_1.Minus, { className: "size-3.5" }) : (0, jsx_runtime_1.jsx)(lucide_react_1.Check, { className: "size-3.5" }) }) }));
}
//# sourceMappingURL=checkbox.js.map