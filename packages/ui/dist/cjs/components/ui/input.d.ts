import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Input — базовое поле ввода.
 *
 * Граница — единственный сигнал, который меняется при фокусе: за 140 мс
 * до цвета акцента, плюс кольцо. Фон не заливается, чтобы поле не
 * «вспыхивало» на каждом клике.
 */
declare const inputVariants: (props?: ({
    variant?: "outline" | "filled" | "underline" | null | undefined;
    inputSize?: "sm" | "md" | "lg" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
export interface InputProps extends Omit<React.ComponentProps<"input">, "size">, VariantProps<typeof inputVariants> {
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
}
declare function Input({ className, variant, inputSize, startIcon, endIcon, type, ...props }: InputProps): React.JSX.Element;
export { Input, inputVariants };
