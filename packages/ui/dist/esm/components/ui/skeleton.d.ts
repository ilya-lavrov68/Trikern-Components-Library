import * as React from "react";
/**
 * Skeleton — заглушка на время загрузки.
 * Пульсация только при motion-safe (prefers-reduced-motion: no-preference),
 * иначе остаётся статичная плашка.
 * Для скринридеров контейнер помечается aria-busy, а сам каркас — aria-hidden.
 */
declare function Skeleton({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
/** Обёртка с корректной семантикой загрузки. */
declare function SkeletonGroup({ className, loading, label, children, ...props }: React.ComponentProps<"div"> & {
    loading?: boolean;
    label?: string;
}): React.JSX.Element;
export { Skeleton, SkeletonGroup };
//# sourceMappingURL=skeleton.d.ts.map