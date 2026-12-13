"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "../../lib/utils.js";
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
    return (_jsx(TraceContext.Provider, { value: { open, toggle }, children: _jsx("div", { "data-slot": "trace", className: cn("rounded-[var(--radius-card)] border border-border", className), ...props, children: children }) }));
}
function TraceHeader({ className, children, ...props }) {
    const ctx = React.useContext(TraceContext);
    return (_jsxs("button", { type: "button", onClick: ctx?.toggle, "aria-expanded": ctx?.open, className: cn("flex w-full items-center gap-2 px-3 py-2 text-left text-base font-medium", "focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:outline-none", className), ...props, children: [_jsx(ChevronRight, { className: cn("size-3.5 shrink-0 transition-transform duration-[var(--motion-base)] ease-[var(--ease-brand)]", "motion-reduce:transition-none", ctx?.open && "rotate-90"), "aria-hidden": true }), children] }));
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
    return (_jsxs("div", { "data-slot": "trace-step", className: cn("flex items-start gap-2.5 border-t px-3 py-2 text-base", className), ...props, children: [_jsx("span", { className: cn("mt-1.5 size-1.5 shrink-0 rounded-full", style.dot), "aria-hidden": true }), _jsxs("span", { className: "flex min-w-0 flex-col gap-0.5", children: [_jsxs("span", { className: "flex items-center gap-2", children: [title, _jsx("span", { className: "sr-only", children: style.label }), duration && _jsx("span", { className: "text-micro text-muted-foreground", children: duration })] }), detail && _jsx("span", { className: "font-mono text-micro break-words text-muted-foreground", children: detail })] })] }));
}
export { Trace, TraceHeader, TraceStep };