import * as React from "react";
interface FieldProps {
    label?: React.ReactNode;
    helperText?: React.ReactNode;
    error?: React.ReactNode;
    required?: boolean;
    className?: string;
    /**
     * Лимит символов. Показывает счётчик и предупреждает, когда до предела
     * осталось меньше 10%. Счётчик считает по значению контрола, поэтому
     * Field знает только про `maxLength` — контрол должен его поддержать.
     */
    maxLength?: number;
    /** Иконка или знак перед полем: валюта, единица, поиск. */
    prefix?: React.ReactNode;
    /** Пояснение после поля: «м», «%», клавиша. */
    suffix?: React.ReactNode;
    children: React.ReactElement<{
        id?: string;
        "aria-invalid"?: boolean;
        "aria-describedby"?: string;
        value?: unknown;
        defaultValue?: unknown;
        onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    }>;
}
/**
 * Field — Label + контрол + helper/ошибка + счётчик.
 *
 * Чем отличается от shadcn: Field здесь не обёртка, а микро-форма. Он держит
 * то, что в каждом проекте пишут заново:
 *
 *   связи        label → htmlFor, ошибка → role="alert" и aria-describedby
 *   счётчик      считает символы и краснеет на подходе к лимиту
 *   prefix/suffix рамка одна, элементы внутри неё
 *
 * Ошибка показывается мгновенно: это факт о вводе, а не анимация.
 * Helper остаётся статичным и меняется на ошибку, а не соседствует с ней —
 * две строки мелкого текста под полем читаются хуже одной.
 */
declare function Field({ label, helperText, error, required, className, maxLength, prefix, suffix, children, }: FieldProps): React.JSX.Element;
export { Field };
