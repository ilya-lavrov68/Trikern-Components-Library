"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Progress = Progress;
const jsx_runtime_1 = require("react/jsx-runtime");
const utils_1 = require("../../lib/utils.js");
/**
 * Progress — индикатор выполнения.
 *
 * Два режима:
 *   <Progress value={64} />                  — детерминированный (значение известно);
 *   <Progress value={null} label="Загрузка" /> — неопределённый (анимация бежит).
 *
 * a11y: role="progressbar" + aria-valuenow/min/max. При value={null}
 * aria-valuenow не выставляется — скринридер корректно сообщает «в процессе».
 * Анимация полосы отключается при prefers-reduced-motion.
 */
function Progress({ className, value, max = 100, label, showValue = false, ...props }) {
    const indeterminate = value === null || value === undefined;
    const clamped = indeterminate ? 0 : Math.min(Math.max(value, 0), max);
    const percent = indeterminate ? 0 : Math.round((clamped / max) * 100);
    return ((0, jsx_runtime_1.jsxs)("div", { className: (0, utils_1.cn)("flex w-full items-center gap-3", className), children: [(0, jsx_runtime_1.jsx)("div", { "data-slot": "progress", "data-state": indeterminate ? "indeterminate" : "determinate", role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": indeterminate ? undefined : clamped, "aria-valuetext": indeterminate ? undefined : `${percent}%`, className: (0, utils_1.cn)("relative h-2 w-full overflow-hidden rounded-[var(--radius-pill,9999px)] bg-secondary"), ...props, children: (0, jsx_runtime_1.jsx)("div", { "data-slot": "progress-indicator", className: (0, utils_1.cn)("h-full rounded-[var(--radius-pill,9999px)] bg-primary", 
                    // Полоса догоняет значение за base: это фоновая обратная связь,
                    // а не действие пользователя — instant здесь выглядел бы рвано.
                    "transition-[width] duration-[var(--motion-base)] ease-[var(--ease-brand-in-out)]", indeterminate && "motion-safe:animate-progress-indeterminate w-1/2"), style: indeterminate ? undefined : { width: `${percent}%` } }) }), showValue && !indeterminate ? ((0, jsx_runtime_1.jsxs)("span", { className: "w-10 shrink-0 text-right text-micro font-medium text-muted-foreground tabular-nums", children: [percent, "%"] })) : null] }));
}