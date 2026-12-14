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
 *
 * indeterminate поддерживается («частично выбрано» в древовидных списках):
 *   <Checkbox checked="indeterminate" />
 *
 * Галочка не появляется рывком: она прорастает из 60% за 90 мс. Это
 * единственное движение — сам квадрат меняет цвет за fast. Клик по label
 * с htmlFor переключает флажок, фокус-кольцо видно с клавиатуры.
 */
function Checkbox({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(CheckboxPrimitive.Root, { "data-slot": "checkbox", className: (0, utils_1.cn)(
        // Квадрат 16px: меньше — промах на тач-экране, больше — не встаёт
        // в строку с 14px-текстом. Радиус 4px здесь единственное место,
        // где он уместен: у квадрата углы и должны быть почти прямыми.
        "peer size-4 shrink-0 rounded-[var(--radius-micro)] border border-input bg-card outline-none", 
        // Рамка темнеет под курсором: до клика видно, что с элементом
        // можно взаимодействовать.
        "hover:border-[color-mix(in_oklab,var(--input)_55%,var(--foreground))]", 
        // transition объявляется один раз: два списка свойств конкурируют,
        // и второй молча отменяет первый.
        "transition-[color,background-color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45", "disabled:cursor-not-allowed disabled:opacity-50", "aria-invalid:border-destructive aria-invalid:ring-destructive/25", "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground", className), ...props, children: (0, jsx_runtime_1.jsx)(CheckboxPrimitive.Indicator, { "data-slot": "checkbox-indicator", className: (0, utils_1.cn)("flex items-center justify-center text-current", 
            // Галочка «прорастает»: 60% → 100% за instant, без отскока
            "animate-in zoom-in-50 duration-[var(--motion-instant)] ease-[var(--ease-brand-emphasis)]", "motion-reduce:animate-none"), children: props.checked === "indeterminate" ? (0, jsx_runtime_1.jsx)(lucide_react_1.Minus, { className: "size-3.5" }) : (0, jsx_runtime_1.jsx)(lucide_react_1.Check, { className: "size-3.5" }) }) }));
}