"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Skeleton = Skeleton;
exports.SkeletonGroup = SkeletonGroup;
const jsx_runtime_1 = require("react/jsx-runtime");
const utils_1 = require("../../lib/utils.js");
/**
 * Skeleton — заглушка на время загрузки.
 *
 * Пульсация мягкая и медленнее остального интерфейса: это фон, а не
 * действие. Резкая вспышка отвлекает от того, что пользователь ждёт.
 * При prefers-reduced-motion остаётся статичная плашка.
 * Для скринридеров контейнер помечается aria-busy, каркас — aria-hidden.
 */
function Skeleton({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "skeleton", "aria-hidden": "true", className: (0, utils_1.cn)("rounded-[var(--radius-badge,var(--radius-micro))] bg-muted", "motion-safe:animate-skeleton-shimmer", className), ...props }));
}
/** Обёртка с корректной семантикой загрузки. */
function SkeletonGroup({ className, loading = true, label = "Загрузка", children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "skeleton-group", "aria-busy": loading, "aria-live": "polite", className: className, ...props, children: [loading ? (0, jsx_runtime_1.jsx)("span", { className: "sr-only", children: label }) : null, children] }));
}