import { jsx as _jsx } from "react/jsx-runtime";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
/**
 * Typography — шкала текста бренда.
 * Сгенерировано brandbook: heading Geist, body Geist,
 * вес 800, плотность normal.
 */
const typographyVariants = cva("text-foreground", {
    variants: {
        variant: {
            display: "font-heading text-5xl md:text-6xl font-[800] tracking-tight leading-[1.05] ",
            h1: "font-heading text-4xl md:text-5xl font-[800] tracking-tight leading-tight ",
            h2: "font-heading text-3xl md:text-4xl font-[800] tracking-tight leading-tight",
            h3: "font-heading text-2xl font-semibold leading-snug",
            h4: "font-heading text-xl font-semibold leading-snug",
            lead: "text-xl text-muted-foreground leading-relaxed",
            body: "text-base leading-relaxed",
            small: "text-sm leading-normal",
            muted: "text-sm text-muted-foreground",
            caption: "text-xs text-muted-foreground uppercase tracking-wider",
            code: "font-mono text-sm rounded bg-muted px-1.5 py-0.5",
            blockquote: "border-l-4 border-primary pl-4 italic text-muted-foreground",
        },
    },
    defaultVariants: { variant: "body" },
});
const defaultTag = {
    display: "h1",
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h4",
    lead: "p",
    body: "p",
    small: "small",
    muted: "p",
    caption: "span",
    code: "code",
    blockquote: "blockquote",
};
function Typography({ variant = "body", as, asChild, className, ...props }) {
    const Comp = asChild ? Slot : as ?? defaultTag[variant ?? "body"];
    return (_jsx(Comp, { "data-slot": "typography", "data-variant": variant, className: cn(typographyVariants({ variant }), className), ...props }));
}
export { Typography, typographyVariants };
//# sourceMappingURL=typography.js.map