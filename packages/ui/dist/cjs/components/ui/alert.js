"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.alertVariants = void 0;
exports.Alert = Alert;
exports.AlertDescription = AlertDescription;
exports.AlertTitle = AlertTitle;
const jsx_runtime_1 = require("react/jsx-runtime");
const class_variance_authority_1 = require("class-variance-authority");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * Alert — статичный блок статуса (в отличие от Toast не исчезает).
 * Иконка выбирается по варианту; ошибка получает role="alert",
 * остальные — role="status", чтобы скринридер озвучивал их мягче.
 */
const alertVariants = (0, class_variance_authority_1.cva)("relative flex w-full items-start gap-3 rounded-[var(--radius-card,var(--radius-item))] border px-4 py-3 text-sm [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0", {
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
exports.alertVariants = alertVariants;
const ICONS = {
    default: lucide_react_1.Info,
    info: lucide_react_1.Info,
    success: lucide_react_1.CircleCheck,
    warning: lucide_react_1.TriangleAlert,
    destructive: lucide_react_1.CircleAlert,
};
function Alert({ className, variant = "default", icon, children, ...props }) {
    const Icon = ICONS[variant ?? "default"] ?? lucide_react_1.Info;
    const role = variant === "destructive" ? "alert" : "status";
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "alert", role: role, className: (0, utils_1.cn)(alertVariants({ variant }), className), ...props, children: [icon === false ? null : (icon ?? (0, jsx_runtime_1.jsx)(Icon, {})), (0, jsx_runtime_1.jsx)("div", { className: "min-w-0 flex-1", children: children })] }));
}
function AlertTitle({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("p", { "data-slot": "alert-title", className: (0, utils_1.cn)("mb-0.5 leading-none font-bold", className), ...props });
}
function AlertDescription({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("p", { "data-slot": "alert-description", className: (0, utils_1.cn)("text-sm opacity-85", className), ...props });
}
//# sourceMappingURL=alert.js.map