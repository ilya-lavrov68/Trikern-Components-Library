import * as React from "react";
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
declare function Spinner({ className, size, label, ...props }: React.ComponentProps<"span"> & {
    size?: "sm" | "md" | "lg";
    label?: string;
}): React.JSX.Element;
export { Spinner };
//# sourceMappingURL=spinner.d.ts.map