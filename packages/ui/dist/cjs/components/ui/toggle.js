"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggleVariants = void 0;
exports.Toggle = Toggle;
const jsx_runtime_1 = require("react/jsx-runtime");
const TogglePrimitive = require("@radix-ui/react-toggle");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * Toggle — кнопка с двумя состояниями.
 *
 *   <Toggle aria-label="Жирный" pressed={bold} onPressedChange={setBold}><Bold /></Toggle>
 *
 * Отличие от Button: у Toggle есть состояние on/off, которое видно
 * (`data-state="on"`). Отличие от Switch и Checkbox: Toggle — действие в
 * панели инструментов, его результат применяется сразу (форматирование,
 * фильтр), а не откладывается до «Сохранить». Switch/Checkbox — для
 * настроек.
 *
 * Никогда не используйте Toggle для «включить функцию» в форме: состояние
 * потеряется при закрытии. Для настроек — Switch.
 *
 * Включённое состояние — surface-accent, а не второй цвет: в панели
 * инструментов таких кнопок может быть пять, и герой-цвет на всех сразу
 * превращает панель в светофор.
 */
const toggleVariants = (0, class_variance_authority_1.cva)([
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button,var(--radius-item))] text-base font-medium",
    "outline-none select-none",
    "transition-[color,background-color,border-color,box-shadow] duration-[var(--motion-fast)] ease-[var(--ease-brand)]",
    "active:duration-[var(--motion-instant)]",
    "hover:bg-muted hover:text-muted-foreground",
    "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45",
    "disabled:pointer-events-none disabled:opacity-50",
    "data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
    "[&_svg:not([class*='size-'])]:size-4",
], {
    variants: {
        variant: {
            default: "bg-transparent",
            outline: "border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground",
        },
        size: {
            sm: "h-8 min-w-8 px-2",
            md: "h-9 min-w-9 px-2.5",
            lg: "h-10 min-w-10 px-3",
        },
    },
    defaultVariants: { variant: "default", size: "md" },
});
exports.toggleVariants = toggleVariants;
function Toggle({ className, variant, size, ...props }) {
    return ((0, jsx_runtime_1.jsx)(TogglePrimitive.Root, { "data-slot": "toggle", className: (0, utils_1.cn)(toggleVariants({ variant, size }), className), ...props }));
}