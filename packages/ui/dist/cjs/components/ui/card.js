"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cardVariants = void 0;
exports.Card = Card;
exports.CardMedia = CardMedia;
exports.CardHeader = CardHeader;
exports.CardTitle = CardTitle;
exports.CardDescription = CardDescription;
exports.CardAction = CardAction;
exports.CardContent = CardContent;
exports.CardFooter = CardFooter;
const jsx_runtime_1 = require("react/jsx-runtime");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * Card — поверхность для группировки контента.
 *
 * Четыре варианта: default (плоская), interactive (кликабельная —
 * поднимается на 2px при наведении), featured (акцентная), media
 * (картинка вплотную к краю).
 *
 * Интерактивная карта реагирует на fast и не «прыгает»:
 * подъём 2px читается как отклик, 8px — как анимация ради анимации.
 */
const cardVariants = (0, class_variance_authority_1.cva)("flex flex-col gap-6 rounded-[var(--radius-card,var(--radius-item))] bg-card text-card-foreground", {
    variants: {
        variant: {
            // default: карточка — это поверхность, а не серое пятно. Рамка +
            // контактная тень отделяют её от фона в обеих темах; bg-muted на
            // светлой теме давал почти невидимый прямоугольник.
            default: "border border-border bg-card shadow-[var(--shadow-xs)]",
            interactive: "border bg-card cursor-pointer transition-[border-color,box-shadow,transform] duration-[var(--motion-fast)] ease-[var(--ease-brand)] hover:border-primary/40 hover:shadow-md motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45 motion-reduce:hover:translate-y-0",
            featured: "border-2 border-primary bg-card shadow-lg ring-4 ring-primary/10",
            media: "overflow-hidden border bg-card p-0 gap-0",
        },
        padding: {
            compact: "py-4 [--card-px:--spacing(4)] [--card-py:--spacing(4)]",
            normal: "py-6 [--card-px:--spacing(6)] [--card-py:--spacing(6)]",
            spacious: "py-8 [--card-px:--spacing(8)] [--card-py:--spacing(8)]",
        },
    },
    defaultVariants: {
        variant: "default",
        padding: "normal",
    },
});
exports.cardVariants = cardVariants;
function Card({ className, variant, padding, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "card", "data-variant": variant, className: (0, utils_1.cn)(cardVariants({ variant, padding }), className), ...props }));
}
/**
 * CardMedia — изображение от края до края.
 * Внешние отступы компенсируют padding карточки через переменную --card-px.
 */
function CardMedia({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "card-media", className: (0, utils_1.cn)("overflow-hidden rounded-t-[inherit] [margin-inline:calc(var(--card-px)*-1)] [margin-top:calc(var(--card-py)*-1)]", className), ...props }));
}
function CardHeader({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "card-header", className: (0, utils_1.cn)("grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-(--card-px) has-data-[slot=card-action]:grid-cols-[1fr_auto]", className), ...props }));
}
function CardTitle({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("h3", { "data-slot": "card-title", className: (0, utils_1.cn)("font-heading text-lg leading-tight font-semibold", className), ...props }));
}
function CardDescription({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("p", { "data-slot": "card-description", className: (0, utils_1.cn)("text-base text-muted-foreground", className), ...props }));
}
function CardAction({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "card-action", className: (0, utils_1.cn)("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className), ...props }));
}
function CardContent({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "card-content", className: (0, utils_1.cn)("px-(--card-px)", className), ...props });
}
function CardFooter({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "card-footer", className: (0, utils_1.cn)("flex items-center gap-2 px-(--card-px) [.border-t]:pt-6", className), ...props }));
}