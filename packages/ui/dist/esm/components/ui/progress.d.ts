import * as React from "react";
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
declare function Progress({ className, value, max, label, showValue, ...props }: React.ComponentProps<"div"> & {
    /** 0…max — прогресс; null/undefined — неопределённое состояние. */
    value?: number | null;
    max?: number;
    /** Текстовое описание для скринридера (не путать с подписью над полосой). */
    label?: string;
    /** Показать процент справа от полосы. */
    showValue?: boolean;
}): React.JSX.Element;
export { Progress };
//# sourceMappingURL=progress.d.ts.map