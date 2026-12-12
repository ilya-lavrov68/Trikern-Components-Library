import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Typography — шкала текста бренда.
 * Сгенерировано brandbook: heading Geist, body Geist,
 * вес 800, плотность normal.
 */
declare const typographyVariants: (props?: ({
    variant?: "blockquote" | "body" | "caption" | "code" | "h1" | "h2" | "h3" | "h4" | "small" | "display" | "lead" | "muted" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
interface TypographyProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof typographyVariants> {
    as?: React.ElementType;
    asChild?: boolean;
}
declare function Typography({ variant, as, asChild, className, ...props }: TypographyProps): React.JSX.Element;
export { Typography, typographyVariants };
//# sourceMappingURL=typography.d.ts.map