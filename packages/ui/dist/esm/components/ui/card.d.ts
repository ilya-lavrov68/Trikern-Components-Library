import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Card — brand variants.
 * Сгенерировано brandbook. Варианты: default, interactive, featured, media
 */
declare const cardVariants: (props?: ({
    variant?: "default" | "media" | "interactive" | "featured" | null | undefined;
    padding?: "compact" | "normal" | "spacious" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
interface CardProps extends React.ComponentProps<"div">, VariantProps<typeof cardVariants> {
}
declare function Card({ className, variant, padding, ...props }: CardProps): React.JSX.Element;
/**
 * CardMedia — изображение от края до края.
 * Внешние отступы компенсируют padding карточки через переменную --card-px.
 */
declare function CardMedia({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CardHeader({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CardTitle({ className, ...props }: React.ComponentProps<"h3">): React.JSX.Element;
declare function CardDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function CardAction({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CardContent({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
declare function CardFooter({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { Card, CardMedia, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter, cardVariants, };
//# sourceMappingURL=card.d.ts.map