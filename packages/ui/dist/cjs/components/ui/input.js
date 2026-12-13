"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputVariants = void 0;
exports.Input = Input;
const jsx_runtime_1 = require("react/jsx-runtime");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * Input — базовое поле ввода.
 *
 * Граница — единственный сигнал, который меняется при фокусе: за 140 мс
 * до цвета акцента, плюс кольцо. Фон не заливается, чтобы поле не
 * «вспыхивало» на каждом клике.
 */
const inputVariants = (0, class_variance_authority_1.cva)([
    "flex w-full min-w-0 bg-transparent text-base md:text-base",
    "font-ui",
    "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
    "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-base file:font-medium",
    "outline-none disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/60",
    "transition-[color,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
], {
    variants: {
        variant: {
            outline: "rounded-[var(--radius-input)] border border-input bg-card shadow-xs hover:border-[color-mix(in_oklab,var(--input)_78%,var(--foreground))] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45",
            filled: "rounded-[var(--radius-input)] border border-transparent bg-muted hover:bg-[color-mix(in_oklab,var(--muted)_92%,var(--foreground))] focus-visible:bg-card focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45",
            underline: "rounded-none border-0 border-b-2 border-input px-0 focus-visible:border-primary",
        },
        inputSize: {
            sm: "h-8 px-2.5 text-base",
            md: "h-10 px-3 py-2",
            lg: "h-12 px-4 text-base",
        },
    },
    defaultVariants: {
        variant: "filled",
        inputSize: "md",
    },
});
exports.inputVariants = inputVariants;
function Input({ className, variant, inputSize, startIcon, endIcon, type, ...props }) {
    const input = ((0, jsx_runtime_1.jsx)("input", { type: type, "data-slot": "input", className: (0, utils_1.cn)(inputVariants({ variant, inputSize }), startIcon && "pl-9", endIcon && "pr-9", className), ...props }));
    if (!startIcon && !endIcon)
        return input;
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "input-wrapper", className: "relative flex items-center", children: [startIcon && ((0, jsx_runtime_1.jsx)("span", { className: "pointer-events-none absolute left-3 text-muted-foreground [&_svg]:size-4", children: startIcon })), input, endIcon && ((0, jsx_runtime_1.jsx)("span", { className: "pointer-events-none absolute right-3 text-muted-foreground [&_svg]:size-4", children: endIcon }))] }));
}