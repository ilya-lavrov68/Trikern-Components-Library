import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cva } from "class-variance-authority";
import { Info, CircleCheck, TriangleAlert, CircleAlert } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * Alert — статичный блок статуса (в отличие от Toast не исчезает).
 * Иконка выбирается по варианту; ошибка получает role="alert",
 * остальные — role="status", чтобы скринридер озвучивал их мягче.
 */
const alertVariants = cva("relative flex w-full items-start gap-3 rounded-[var(--radius-card,var(--radius-item))] border px-4 py-3 text-sm [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0", {
    variants: {
        variant: {
            default: "border-border bg-card text-card-foreground [&>svg]:text-muted-foreground",
            info: "border-transparent bg-info/15 text-info [&>svg]:text-info",
            success: "border-transparent bg-success/15 text-success [&>svg]:text-success",
            warning: "border-transparent bg-warning/15 text-warning [&>svg]:text-warning",
            destructive: "border-transparent bg-destructive/15 text-destructive [&>svg]:text-destructive",
        },
    },
    defaultVariants: { variant: "default" },
});
const ICONS = {
    default: Info,
    info: Info,
    success: CircleCheck,
    warning: TriangleAlert,
    destructive: CircleAlert,
};
function Alert({ className, variant = "default", icon, children, ...props }) {
    const Icon = ICONS[variant ?? "default"] ?? Info;
    const role = variant === "destructive" ? "alert" : "status";
    return (_jsxs("div", { "data-slot": "alert", role: role, className: cn(alertVariants({ variant }), className), ...props, children: [icon === false ? null : (icon ?? _jsx(Icon, {})), _jsx("div", { className: "min-w-0 flex-1", children: children })] }));
}
function AlertTitle({ className, ...props }) {
    return _jsx("p", { "data-slot": "alert-title", className: cn("mb-0.5 leading-none font-bold", className), ...props });
}
function AlertDescription({ className, ...props }) {
    return _jsx("p", { "data-slot": "alert-description", className: cn("text-sm opacity-85", className), ...props });
}
export { Alert, AlertDescription, AlertTitle, alertVariants };
//# sourceMappingURL=alert.js.map