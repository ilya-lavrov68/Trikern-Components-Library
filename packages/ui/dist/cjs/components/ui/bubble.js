"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bubble = Bubble;
exports.BubbleContent = BubbleContent;
exports.BubbleMeta = BubbleMeta;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * Bubble — реплика в диалоге (сообщение чата, комментарий, письмо).
 *
 *   <Bubble variant="primary" align="end">
 *     <BubbleContent>Сколько стоит доставка?</BubbleContent>
 *   </Bubble>
 *
 * align="end" — реплика пользователя справа, "start" — собеседника или
 * ассистента слева. Форма с «хвостом» у угла, ближайшего к автору: так
 * глаз сразу понимает, кто говорит, без чтения подписи.
 *
 * Не используйте разные цвета для каждого участника: различайте
 * положением и, при необходимости, аватаром. Цвет — для роли
 * (пользователь / система), а не для личности.
 */
const bubbleVariants = (0, class_variance_authority_1.cva)("flex w-fit max-w-[85%] flex-col gap-1", {
    variants: {
        align: {
            start: "self-start",
            end: "self-end items-end",
        },
        variant: {
            default: "",
            primary: "",
            muted: "",
        },
    },
    defaultVariants: { align: "start", variant: "default" },
});
const bubbleContentVariants = (0, class_variance_authority_1.cva)("rounded-[var(--radius-card)] px-3.5 py-2 text-sm leading-relaxed", {
    variants: {
        variant: {
            default: "bg-muted text-foreground",
            primary: "bg-primary text-primary-foreground",
            muted: "bg-transparent text-muted-foreground",
        },
        align: {
            start: "rounded-tl-sm",
            end: "rounded-tr-sm",
        },
    },
    defaultVariants: { variant: "default", align: "start" },
});
const BubbleContext = React.createContext({});
function Bubble({ className, align, variant, ...props }) {
    return ((0, jsx_runtime_1.jsx)(BubbleContext.Provider, { value: { align: align ?? undefined, variant: variant ?? undefined }, children: (0, jsx_runtime_1.jsx)("div", { "data-slot": "bubble", className: (0, utils_1.cn)(bubbleVariants({ align, variant }), className), ...props }) }));
}
function BubbleContent({ className, variant, align, ...props }) {
    const ctx = React.useContext(BubbleContext);
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "bubble-content", className: (0, utils_1.cn)(bubbleContentVariants({ variant: variant ?? ctx.variant, align: align ?? ctx.align }), className), ...props }));
}
function BubbleMeta({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "bubble-meta", className: (0, utils_1.cn)("px-1 text-[0.6875rem] text-muted-foreground", className), ...props });
}
//# sourceMappingURL=bubble.js.map