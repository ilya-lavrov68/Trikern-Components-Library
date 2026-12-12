import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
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
const markerVariants = cva("inline-flex items-center gap-1.5 text-xs font-medium", {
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
const dotVariants = cva("size-1.5 rounded-full", {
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
    return (_jsxs("span", { "data-slot": "marker", "data-variant": variant, className: cn(markerVariants({ variant }), className), ...props, children: [icon ?? _jsx("span", { className: cn(dotVariants({ variant })), "aria-hidden": true }), children] }));
}
export { Marker };
//# sourceMappingURL=marker.js.map