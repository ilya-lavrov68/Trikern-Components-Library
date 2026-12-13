import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Typography — шкала текста бренда.
 *
 * Две семьи: Sora для заголовков и титулов, Inter для тела, Geist Mono для
 * кода. Шкала построена на плотном трекинге заголовков (tracking-tight):
 * крупный текст без этого «рассыпается» и выглядит любительски.
 *
 * Роли, а не размеры: `display` — витринный титул, `h1`–`h4` — секции,
 * `lead`/`body`/`small` — текст, `caption` — подпись, `code` — код.
 */
declare const typographyVariants: (props?: ({
    variant?: "caption" | "display" | "small" | "lead" | "h3" | "h2" | "h1" | "blockquote" | "body" | "code" | "h4" | "muted" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
interface TypographyProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof typographyVariants> {
    as?: React.ElementType;
    asChild?: boolean;
}
declare function Typography({ variant, as, asChild, className, ...props }: TypographyProps): React.JSX.Element;
export { Typography, typographyVariants };
