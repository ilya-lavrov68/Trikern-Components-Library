"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Marker = Marker;
const jsx_runtime_1 = require("react/jsx-runtime");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * Marker — маленькая пометка-статус: источник ответа, шаг процесса,
 * тип записи.
 *
 *   <Marker variant="success">Проверено</Marker>
 *   <Marker variant="warning" icon={<Clock />}>В обработке</Marker>
 *
 * Отличие от Badge: Badge — для счётчиков и категорий (цветной фон,
 * заметный), Marker — служебная метка в строке текста (точка + подпись,
 * тише). Не ставьте больше двух Marker в одной строке — смысл теряется.
 *
 * Цвет не единственный сигнал: текст внутри должен называть статус.
 */
const markerVariants = (0, class_variance_authority_1.cva)("inline-flex items-center gap-1.5 text-xs font-medium", {
    variants: {
        variant: {
            default: "text-muted-foreground",
            success: "text-emerald-600 dark:text-emerald-400",
            warning: "text-amber-600 dark:text-amber-400",
            danger: "text-destructive",
            info: "text-primary",
        },
    },
    defaultVariants: { variant: "default" },
});
const dotVariants = (0, class_variance_authority_1.cva)("size-1.5 rounded-full", {
    variants: {
        variant: {
            default: "bg-muted-foreground",
            success: "bg-emerald-500",
            warning: "bg-amber-500",
            danger: "bg-destructive",
            info: "bg-primary",
        },
    },
    defaultVariants: { variant: "default" },
});
function Marker({ className, variant, icon, children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)("span", { "data-slot": "marker", "data-variant": variant, className: (0, utils_1.cn)(markerVariants({ variant }), className), ...props, children: [icon ?? (0, jsx_runtime_1.jsx)("span", { className: (0, utils_1.cn)(dotVariants({ variant })), "aria-hidden": true }), children] }));
}
//# sourceMappingURL=marker.js.map