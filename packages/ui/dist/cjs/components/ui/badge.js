"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.badgeVariants = void 0;
exports.Badge = Badge;
const jsx_runtime_1 = require("react/jsx-runtime");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
const badgeVariants = (0, class_variance_authority_1.cva)("inline-flex w-fit items-center gap-1 rounded-[var(--radius-badge,var(--radius-micro))] border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap [&>svg]:size-3 font-ui", {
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
exports.badgeVariants = badgeVariants;
function Badge({ className, variant, ...props }) {
    return (0, jsx_runtime_1.jsx)("span", { "data-slot": "badge", className: (0, utils_1.cn)(badgeVariants({ variant }), className), ...props });
}
//# sourceMappingURL=badge.js.map