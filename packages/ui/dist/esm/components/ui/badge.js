import { jsx as _jsx } from "react/jsx-runtime";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
const badgeVariants = cva("inline-flex w-fit items-center gap-1 rounded-[var(--radius-badge,var(--radius-micro))] border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap [&>svg]:size-3 font-ui", {
    variants: {
        variant: {
            default: "border-transparent bg-primary text-primary-foreground",
            secondary: "border-transparent bg-secondary text-secondary-foreground",
            outline: "text-foreground",
            success: "border-transparent bg-success/15 text-success",
            warning: "border-transparent bg-warning/15 text-warning",
            destructive: "border-transparent bg-destructive/15 text-destructive",
            info: "border-transparent bg-info/15 text-info",
        },
    },
    defaultVariants: { variant: "default" },
});
function Badge({ className, variant, ...props }) {
    return _jsx("span", { "data-slot": "badge", className: cn(badgeVariants({ variant }), className), ...props });
}
export { Badge, badgeVariants };
//# sourceMappingURL=badge.js.map