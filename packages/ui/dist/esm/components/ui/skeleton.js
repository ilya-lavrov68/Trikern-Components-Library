import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "../../lib/utils.js";
/**
 * Skeleton — заглушка на время загрузки.
 *
 * Пульсация мягкая и медленнее остального интерфейса: это фон, а не
 * действие. Резкая вспышка отвлекает от того, что пользователь ждёт.
 * При prefers-reduced-motion остаётся статичная плашка.
 * Для скринридеров контейнер помечается aria-busy, каркас — aria-hidden.
 */
function Skeleton({ className, ...props }) {
    return (_jsx("div", { "data-slot": "skeleton", "aria-hidden": "true", className: cn("rounded-[var(--radius-badge,var(--radius-micro))] bg-muted", "motion-safe:animate-skeleton-shimmer", className), ...props }));
}
/** Обёртка с корректной семантикой загрузки. */
function SkeletonGroup({ className, loading = true, label = "Загрузка", children, ...props }) {
    return (_jsxs("div", { "data-slot": "skeleton-group", "aria-busy": loading, "aria-live": "polite", className: className, ...props, children: [loading ? _jsx("span", { className: "sr-only", children: label }) : null, children] }));
}
export { Skeleton, SkeletonGroup };