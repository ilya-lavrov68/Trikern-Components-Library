"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typographyVariants = void 0;
exports.Typography = Typography;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_slot_1 = require("@radix-ui/react-slot");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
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
const typographyVariants = (0, class_variance_authority_1.cva)("text-foreground", {
    variants: {
        variant: {
            /* display — роль витринного шрифта (Sora у Trikern): hero, крупные титулы.
               h1–h4 — заголовки секций; при отдельном display-шрифте сознательно
               остаются на heading, иначе крупный текст «съезжает» по характеру. */
            display: "font-display text-5xl md:text-6xl font-[700] tracking-tight leading-[1.02] ",
            h1: "font-heading text-4xl md:text-5xl font-[700] tracking-tight leading-tight ",
            h2: "font-heading text-3xl md:text-4xl font-[700] tracking-tight leading-tight",
            h3: "font-heading text-2xl font-semibold leading-snug",
            h4: "font-heading text-xl font-semibold leading-snug",
            lead: "text-xl text-muted-foreground leading-relaxed",
            body: "text-base leading-relaxed",
            small: "text-base leading-normal",
            muted: "text-base text-muted-foreground",
            caption: "text-micro text-muted-foreground uppercase tracking-wider font-ui",
            code: "font-mono text-base rounded bg-muted px-1.5 py-0.5",
            blockquote: "border-l-4 border-primary pl-4 italic text-muted-foreground",
        },
    },
    defaultVariants: { variant: "body" },
});
exports.typographyVariants = typographyVariants;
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
    const Comp = asChild ? react_slot_1.Slot : as ?? defaultTag[variant ?? "body"];
    return ((0, jsx_runtime_1.jsx)(Comp, { "data-slot": "typography", "data-variant": variant, className: (0, utils_1.cn)(typographyVariants({ variant }), className), ...props }));
}