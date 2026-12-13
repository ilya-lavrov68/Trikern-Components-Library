import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Button — основная кнопка бренда.
 *
 * Характер: спокойная поверхность, один герой-цвет, ответ на нажатие
 * быстрее, чем глаз успевает заметить. Кнопка не «прыгает» и не съезжает:
 * нажатие видно цветом за 90 мс. Сдвиг сбивает клик по соседям и читается
 * как дешёвый эффект.
 *
 * Скорость — из токенов:
 *   нажатие        → --motion-instant (90 мс)
 *   hover / фокус  → --motion-fast (140 мс)
 *
 * ── Чем отличается от shadcn ──────────────────────────────────────────────
 *
 * У shadcn Button — это набор классов. Здесь кнопка знает своё состояние:
 *
 *   loading        спиннер, блокировка повторного нажатия, aria-busy
 *   success        галочка на 1.5 с после действия, затем возврат
 *   disabledReason причина отключения в подсказке вместо немого disabled
 *
 * Три состояния — ровно те, которые на каждом экране пишут заново
 * («а если загрузка? а как показать, что сработало? а почему нельзя?»).
 * Кнопка берёт их на себя: UX одинаков во всём продукте, а не зависит от
 * того, вспомнил ли автор экрана.
 *
 * Варианты:
 *   default      герой-цвет (один CTA на экран)
 *   secondary    нейтральная поверхность
 *   outline      контур, прозрачный фон
 *   ghost        только текст, фон по наведению
 *   link         текстовая ссылка
 *   destructive  необратимое действие
 *
 * Размеры: sm | md | lg | icon
 */
declare const buttonVariants: (props?: ({
    variant?: "link" | "default" | "secondary" | "outline" | "ghost" | "destructive" | null | undefined;
    size?: "sm" | "md" | "lg" | "icon" | null | undefined;
    fullWidth?: boolean | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
export interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    /** Показывает спиннер, блокирует повторное нажатие, ставит aria-busy. */
    loading?: boolean;
    /**
     * Подтверждение: на 1.5 с кнопка показывает галочку и не реагирует на клики.
     * Ставится вызывающим кодом после успешного действия — кнопка не угадывает,
     * когда операция завершилась.
     */
    success?: boolean;
    /**
     * Причина отключения. Если задана, кнопка получает aria-disabled и
     * подсказку: пользователь видит, чего не хватает, а не молча мёртвую кнопку.
     */
    disabledReason?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    /** Как долго держится состояние success (мс). */
    successDuration?: number;
}
declare function Button({ className, variant, size, fullWidth, asChild, loading, success, disabledReason, leftIcon, rightIcon, disabled, children, successDuration, onClick, onMouseEnter, onFocus, ...props }: ButtonProps): React.JSX.Element;
export { Button, buttonVariants };
