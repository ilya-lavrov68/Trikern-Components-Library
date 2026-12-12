import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Input — брендовая база полей ввода.
 * Сгенерировано brandbook. Стиль по умолчанию: filled
 */
declare const inputVariants: (props?: ({
    variant?: "outline" | "filled" | "underline" | null | undefined;
    inputSize?: "sm" | "md" | "lg" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export interface InputProps extends Omit<React.ComponentProps<"input">, "size">, VariantProps<typeof inputVariants> {
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
}
declare function Input({ className, variant, inputSize, startIcon, endIcon, type, ...props }: InputProps): React.JSX.Element;
export { Input, inputVariants };
//# sourceMappingURL=input.d.ts.map