import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Loader2 } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * Spinner — индикатор загрузки.
 *
 *   <Spinner />           одиночный
 *   <Spinner label="Сохраняем" />   с текстом
 *
 * Отличие от Skeleton: Skeleton показывает будущую вёрстку, Spinner —
 * что работа идёт, но формы результата ещё нет. Для действий длиннее
 * 1–2 секунд лучше Progress: он говорит, сколько осталось.
 *
 * Анимация крутится через motion-safe — при prefers-reduced-motion
 * вращение отключается, остаётся статичная иконка.
 * role="status" объявляет состояние скринридеру без перехвата фокуса.
 */
function Spinner({ className, size = "md", label, ...props }) {
    const dims = { sm: "size-3.5", md: "size-5", lg: "size-7" }[size];
    return (_jsxs("span", { "data-slot": "spinner", role: "status", "aria-label": label ?? "Загрузка", className: cn("inline-flex items-center gap-2 text-muted-foreground", className), ...props, children: [_jsx(Loader2, { className: cn(dims, "motion-safe:animate-spin"), "aria-hidden": true }), label && _jsx("span", { className: "text-sm", children: label })] }));
}
export { Spinner };
//# sourceMappingURL=spinner.js.map