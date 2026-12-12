import * as React from "react";
import { type VariantProps } from "class-variance-authority";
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
declare const bubbleVariants: (props?: ({
    align?: "end" | "start" | null | undefined;
    variant?: "default" | "muted" | "primary" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare const bubbleContentVariants: (props?: ({
    variant?: "default" | "muted" | "primary" | null | undefined;
    align?: "end" | "start" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function Bubble({ className, align, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof bubbleVariants>): React.JSX.Element;
declare function BubbleContent({ className, variant, align, ...props }: React.ComponentProps<"div"> & VariantProps<typeof bubbleContentVariants>): React.JSX.Element;
declare function BubbleMeta({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { Bubble, BubbleContent, BubbleMeta };
//# sourceMappingURL=bubble.d.ts.map