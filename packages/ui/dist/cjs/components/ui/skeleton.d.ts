import * as React from "react";
/**
 * Skeleton — заглушка на время загрузки.
 *
 * Пульсация мягкая и медленнее остального интерфейса: это фон, а не
 * действие. Резкая вспышка отвлекает от того, что пользователь ждёт.
 * При prefers-reduced-motion остаётся статичная плашка.
 * Для скринридеров контейнер помечается aria-busy, каркас — aria-hidden.
 */
declare function Skeleton({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** Обёртка с корректной семантикой загрузки. */
declare function SkeletonGroup({ className, loading, label, children, ...props }: React.ComponentProps<"div"> & {
    loading?: boolean;
    label?: string;
}): React.JSX.Element;
export { Skeleton, SkeletonGroup };
