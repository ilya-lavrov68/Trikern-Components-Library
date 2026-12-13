import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Button — основная кнопка бренда.
 *
 * Характер: спокойная поверхность, один герой-цвет, ответ на нажатие
 * быстрее, чем глаз успевает заметить. Дизайн в духе Helium и Revolut:
 * кнопка не «прыгает», а сжимается на 1px и меняет цвет за 90 мс —
 * ощущение скорости даёт именно сжатие, а не длинный градиент.
 *
 * Скорость — из токенов, не «на глаз»:
 *   hover / focus  → --motion-fast (140 мс)
 *   нажатие        → --motion-instant (90 мс)
 *
 * Варианты:
 *   default      герой-цвет (один CTA на экран)
 *   secondary    нейтральная поверхность
 *   outline      контур, прозрачный фон
 *   ghost        только текст, фон по наведению
 *   link         текстовая ссылка
 *   destructive  необратимое действие
 *
 * Размеры: sm | md | lg | icon
 */
declare const buttonVariants: (props?: ({
    variant?: "default" | "secondary" | "outline" | "ghost" | "link" | "destructive" | null | undefined;
    size?: "sm" | "md" | "lg" | "icon" | null | undefined;
    fullWidth?: boolean | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
export interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    /** Показывает спиннер и блокирует повторное нажатие. */
    loading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}
declare function Button({ className, variant, size, fullWidth, asChild, loading, leftIcon, rightIcon, disabled, children, ...props }: ButtonProps): React.JSX.Element;
export { Button, buttonVariants };
