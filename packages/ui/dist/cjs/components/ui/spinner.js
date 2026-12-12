"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Spinner = Spinner;
const jsx_runtime_1 = require("react/jsx-runtime");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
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
    return ((0, jsx_runtime_1.jsxs)("span", { "data-slot": "spinner", role: "status", "aria-label": label ?? "Загрузка", className: (0, utils_1.cn)("inline-flex items-center gap-2 text-muted-foreground", className), ...props, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Loader2, { className: (0, utils_1.cn)(dims, "motion-safe:animate-spin"), "aria-hidden": true }), label && (0, jsx_runtime_1.jsx)("span", { className: "text-sm", children: label })] }));
}
//# sourceMappingURL=spinner.js.map