"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buttonVariants = void 0;
exports.Button = Button;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_slot_1 = require("@radix-ui/react-slot");
const class_variance_authority_1 = require("class-variance-authority");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * Button — brand variants.
 * Сгенерировано brandbook из .brandbook/brief.json.
 * Варианты: default, secondary, outline, ghost, link, destructive
 * Размеры: sm, md, lg, icon
 *
 * Правьте этот файл свободно: `brandbook generate` не перезапишет его без
 * флага --force (файл с изменённым хэшем считается «вашим»).
 */
const buttonVariants = (0, class_variance_authority_1.cva)([
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "rounded-[var(--radius-button,var(--radius-pill))] text-[0.9375rem] leading-none font-extrabold select-none",
    "font-ui",
    "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:ring-destructive/20 aria-invalid:border-destructive",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    "motion-safe:transition-all motion-safe:duration-150",
    "hover:brightness-95 active:brightness-90"
], {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90",
            secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
            outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline",
            destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 focus-visible:ring-destructive/30",
        },
        size: {
            sm: "h-8 gap-1.5 rounded-md px-3 text-xs",
            md: "h-10 px-4 py-2",
            lg: "h-12 rounded-lg px-6 text-base",
            icon: "size-10",
        },
        fullWidth: {
            true: "w-full",
            false: "",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "md",
        fullWidth: false,
    },
});
exports.buttonVariants = buttonVariants;
function Button({ className, variant, size, fullWidth, asChild = false, loading = false, leftIcon, rightIcon, disabled, children, ...props }) {
    const Comp = asChild ? react_slot_1.Slot : "button";
    return ((0, jsx_runtime_1.jsx)(Comp, { "data-slot": "button", "data-variant": variant, className: (0, utils_1.cn)(buttonVariants({ variant, size, fullWidth, className })), disabled: disabled || loading, "aria-busy": loading || undefined, ...props, children: asChild ? (children) : ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [loading ? (0, jsx_runtime_1.jsx)(lucide_react_1.Loader2, { className: "motion-safe:animate-spin", "aria-hidden": true }) : leftIcon, children, !loading && rightIcon] })) }));
}
//# sourceMappingURL=button.js.map