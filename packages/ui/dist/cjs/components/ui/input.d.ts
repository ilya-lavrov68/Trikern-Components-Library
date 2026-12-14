import * as React from "react";
import { type VariantProps } from "class-variance-authority";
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
declare const fieldBase: readonly ["w-full min-w-0 font-ui bg-card text-base text-foreground", "rounded-[var(--radius-input)] border border-input", "placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground", "outline-none", "transition-[color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "aria-invalid:border-destructive aria-invalid:ring-destructive/25", "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/60"];
/** Состояния, которые одинаковы у всех полей: hover, фокус, кольцо ошибки. */
declare const fieldStates: readonly ["hover:border-[color-mix(in_oklab,var(--input)_78%,var(--foreground))]", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45", "aria-invalid:focus-visible:ring-destructive/25"];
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
/** Экспорт фабрики: Textarea и NativeSelect пользуются тем же набором. */
export { fieldBase, fieldStates };
export interface InputProps extends Omit<React.ComponentProps<"input">, "size">, VariantProps<typeof inputVariants> {
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
}
declare function Input({ className, variant, inputSize, startIcon, endIcon, type, ...props }: InputProps): React.JSX.Element;
export { Input, inputVariants };
