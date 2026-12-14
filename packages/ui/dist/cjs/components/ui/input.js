"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputVariants = exports.fieldStates = exports.fieldBase = void 0;
exports.Input = Input;
const jsx_runtime_1 = require("react/jsx-runtime");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * ── Общая фабрика полей ──────────────────────────────────────────────────
 * Input, Textarea, Select и NativeSelect должны быть одним контролом с
 * разной обвязкой. Пока у каждого свои классы, они расходятся: в одной
 * форме оказываются залитое поле без рамки, поле с рамкой и поле на
 * другом фоне, и это читается как ошибка сборки, даже если всё «ровно».
 *
 * Здесь одно место, где заданы рамка, фон, фокус, ошибка и переход.
 * Компоненты добавляют только то, что действительно отличается: высоту
 * (Input) или ресайз (Textarea).
 */
const fieldBase = [
    "w-full min-w-0 font-ui bg-card text-base text-foreground",
    "rounded-[var(--radius-input)] border border-input",
    "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground",
    "outline-none",
    "transition-[color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/25",
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/60",
];
exports.fieldBase = fieldBase;
/** Состояния, которые одинаковы у всех полей: hover, фокус, кольцо ошибки. */
const fieldStates = [
    "hover:border-[color-mix(in_oklab,var(--input)_78%,var(--foreground))]",
    "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45",
    "aria-invalid:focus-visible:ring-destructive/25",
];
exports.fieldStates = fieldStates;
/**
 * Input — базовое поле ввода.
 *
 * Граница — единственный сигнал, который меняется при фокусе: за 140 мс
 * до цвета акцента, плюс кольцо. Фон не заливается, чтобы поле не
 * «вспыхивало» на каждом клике.
 */
const inputVariants = (0, class_variance_authority_1.cva)([
    "flex",
    ...fieldBase,
    ...fieldStates,
    "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-base file:font-medium",
], {
    variants: {
        variant: {
            outline: "",
            filled: "border-transparent bg-muted hover:bg-[color-mix(in_oklab,var(--muted)_92%,var(--foreground))] focus-visible:bg-card focus-visible:border-ring",
            underline: "rounded-none border-0 border-b-2 border-input bg-transparent px-0 focus-visible:border-primary",
        },
        inputSize: {
            sm: "h-8 px-2.5",
            md: "h-10 px-3",
            lg: "h-12 px-4",
        },
    },
    defaultVariants: {
        // outline, а не filled: рядом в форме стоит Select с рамкой и белым
        // фоном. Залитое поле без рамки рядом с ним читалось как два разных
        // компонента из двух разных библиотек. filled остаётся для плотных
        // панелей, где рамки в каждом поле — шум.
        variant: "outline",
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