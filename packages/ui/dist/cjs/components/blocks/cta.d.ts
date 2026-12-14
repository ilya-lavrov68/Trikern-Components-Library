import * as React from "react";
/**
 * CTA — призыв к действию в конце страницы.
 *
 * ── Чем отличается от Hero ───────────────────────────────────────────────
 *
 * Hero открывает и объясняет, CTA закрывает и просит. Поэтому у CTA нет
 * картинки: экран уже прокручен, человек знает продукт, ему нужно одно
 * действие и одна причина его сделать. Плашка, а не пустое поле: блок
 * должен читаться как отдельный объект, а не как ещё одна секция текста.
 *
 * ── Плашка ───────────────────────────────────────────────────────────────
 *
 * Акцентная — только намеренно. Один сильный блок на странице; если
 * поставить CTA на каждой секции, ни один не выделится. `tone="quiet"`
 * для спокойного варианта в конце длинной формы.
 */
interface CTAProps extends Omit<React.ComponentProps<"section">, "title"> {
    title: React.ReactNode;
    description?: React.ReactNode;
    /** Кнопки. Первая — главная. */
    actions?: React.ReactNode;
    /** Подпись под кнопками: отмена, стоимость, что угодно мелкое. */
    note?: React.ReactNode;
    tone?: "accent" | "quiet";
}
declare const CTA: React.ForwardRefExoticComponent<Omit<CTAProps, "ref"> & React.RefAttributes<HTMLElement>>;
export { CTA };
export type { CTAProps };
