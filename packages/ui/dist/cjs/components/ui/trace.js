"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Trace = Trace;
exports.TraceHeader = TraceHeader;
exports.TraceStep = TraceStep;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * Trace — пошаговая трассировка работы (что делал агент или процесс).
 *
 *   <Trace defaultOpen>
 *     <TraceHeader>Выполнено 4 шага</TraceHeader>
 *     <TraceStep status="done" title="Поиск в документации" duration="1.2 с" />
 *     <TraceStep status="error" title="Запрос к API" detail="429 Too Many Requests" />
 *   </Trace>
 *
 * Зачем раскрываемый: пользователю нужен итог, а детали — чтобы понять,
 * где всё встало. Разворачивание сохраняет оба уровня без ухода на
 * другую страницу.
 *
 * Требование: статус шага показывайте не только цветом, но и текстом или
 * иконкой — иначе пользователь с нарушением цветовосприятия ничего не
 * увидит.
 */
const TraceContext = React.createContext(null);
function Trace({ className, defaultOpen = false, children, ...props }) {
    const [open, setOpen] = React.useState(defaultOpen);
    const toggle = React.useCallback(() => setOpen((v) => !v), []);
    return ((0, jsx_runtime_1.jsx)(TraceContext.Provider, { value: { open, toggle }, children: (0, jsx_runtime_1.jsx)("div", { "data-slot": "trace", className: (0, utils_1.cn)("rounded-[var(--radius-card)] border border-border", className), ...props, children: children }) }));
}
function TraceHeader({ className, children, ...props }) {
    const ctx = React.useContext(TraceContext);
    return ((0, jsx_runtime_1.jsxs)("button", { type: "button", onClick: ctx?.toggle, "aria-expanded": ctx?.open, className: (0, utils_1.cn)("flex w-full items-center gap-2 px-3 py-2 text-left text-base font-medium", "focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", className), ...props, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.ChevronRight, { className: (0, utils_1.cn)("size-3.5 shrink-0 transition-transform duration-[var(--motion-base)] ease-[var(--ease-brand)]", "motion-reduce:transition-none", ctx?.open && "rotate-90"), "aria-hidden": true }), children] }));
}
const stepStyles = {
    done: { dot: "bg-emerald-500", label: "Готово" },
    running: { dot: "bg-primary animate-trace-pulse", label: "Выполняется" },
    error: { dot: "bg-destructive", label: "Ошибка" },
    pending: { dot: "bg-muted-foreground", label: "Ожидает" },
};
function TraceStep({ className, status = "done", title, detail, duration, ...props }) {
    const ctx = React.useContext(TraceContext);
    if (!ctx?.open)
        return null;
    const style = stepStyles[status];
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "trace-step", className: (0, utils_1.cn)("flex items-start gap-2.5 border-t px-3 py-2 text-base", className), ...props, children: [(0, jsx_runtime_1.jsx)("span", { className: (0, utils_1.cn)("mt-1.5 size-1.5 shrink-0 rounded-full", style.dot), "aria-hidden": true }), (0, jsx_runtime_1.jsxs)("span", { className: "flex min-w-0 flex-col gap-0.5", children: [(0, jsx_runtime_1.jsxs)("span", { className: "flex items-center gap-2", children: [title, (0, jsx_runtime_1.jsx)("span", { className: "sr-only", children: style.label }), duration && (0, jsx_runtime_1.jsx)("span", { className: "text-micro text-muted-foreground", children: duration })] }), detail && (0, jsx_runtime_1.jsx)("span", { className: "font-mono text-micro break-words text-muted-foreground", children: detail })] })] }));
}