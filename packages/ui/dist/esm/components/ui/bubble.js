import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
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
const bubbleVariants = cva("flex w-fit max-w-[85%] flex-col gap-1", {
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
const bubbleContentVariants = cva("rounded-[var(--radius-card)] px-3.5 py-2 text-sm leading-relaxed", {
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
    return (_jsx(BubbleContext.Provider, { value: { align: align ?? undefined, variant: variant ?? undefined }, children: _jsx("div", { "data-slot": "bubble", className: cn(bubbleVariants({ align, variant }), className), ...props }) }));
}
function BubbleContent({ className, variant, align, ...props }) {
    const ctx = React.useContext(BubbleContext);
    return (_jsx("div", { "data-slot": "bubble-content", className: cn(bubbleContentVariants({ variant: variant ?? ctx.variant, align: align ?? ctx.align }), className), ...props }));
}
function BubbleMeta({ className, ...props }) {
    return _jsx("div", { "data-slot": "bubble-meta", className: cn("px-1 text-[0.6875rem] text-muted-foreground", className), ...props });
}
export { Bubble, BubbleContent, BubbleMeta };
//# sourceMappingURL=bubble.js.map