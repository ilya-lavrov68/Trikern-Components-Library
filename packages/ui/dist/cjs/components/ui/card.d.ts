import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Card — поверхность для группировки контента.
 *
 * Чем отличается от shadcn:
 *
 *   loading      скелетон вместо содержимого: карточка не «схлопывается»
 *                после загрузки, потому что держит высоту
 *   interactive  честный фокус и клавиатура: Enter/Space срабатывают, как
 *                у кнопки, а рамка меняется цветом, а не подъёмом
 *   без подъёма  элемент не сдвигается при наведении: сдвиг ломает сетку
 *                и читается как дешёвый эффект
 *
 * Варианты:
 *   default      поверхность с границей
 *   interactive  кликабельная: Enter/Space, фокус-кольцо, курсор
 *   featured     акцентная: утолщённая граница и светлое кольцо
 *   media        контент вплотную к краю (картинка или график)
 */
declare const cardVariants: (props?: ({
    variant?: "default" | "media" | "interactive" | "featured" | null | undefined;
    padding?: "compact" | "normal" | "spacious" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
interface CardProps extends Omit<React.ComponentProps<"div">, "onClick">, VariantProps<typeof cardVariants> {
    /** Скелетон загрузки: та же сетка, но содержимое — заглушки. */
    loading?: boolean;
    /**
     * Для variant="interactive": обработчик нажатия. Карточка становится
     * кнопкой для клавиатуры — Enter и Space работают.
     */
    onClick?: React.MouseEventHandler<HTMLDivElement>;
}
declare function Card({ className, variant, padding, loading, onClick, ...props }: CardProps): React.JSX.Element;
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
