import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Button — brand variants.
 * Сгенерировано brandbook из .brandbook/brief.json.
 * Варианты: default, secondary, outline, ghost, link, destructive
 * Размеры: sm, md, lg, icon
 *
 * Правьте этот файл свободно: `brandbook generate` не перезапишет его без
 * флага --force (файл с изменённым хэшем считается «вашим»).
 */
declare const buttonVariants: (props?: ({
    variant?: "default" | "secondary" | "outline" | "ghost" | "link" | "destructive" | null | undefined;
    size?: "sm" | "md" | "lg" | "icon" | null | undefined;
    fullWidth?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    loading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}
declare function Button({ className, variant, size, fullWidth, asChild, loading, leftIcon, rightIcon, disabled, children, ...props }: ButtonProps): React.JSX.Element;
export { Button, buttonVariants };
//# sourceMappingURL=button.d.ts.map