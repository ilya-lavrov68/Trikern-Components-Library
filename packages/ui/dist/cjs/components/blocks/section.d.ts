import * as React from "react";
/**
 * Section — каркас страницы. Первый блок библиотеки и единственный,
 * от которого зависят отступы всех остальных.
 *
 * ── Зачем отдельный блок под это ──────────────────────────────────────────
 *
 * Блоки собираются стопкой: Hero → LogoCloud → Cards → CTA → Footer.
 * Если каждый задаёт свои поля сам, на стыке двух блоков получается
 * 48 + 64 = 112px, а у следующей пары — 80. Ритм страницы начинает
 * зависеть от того, какие блоки случайно оказались рядом, и правка одного
 * роняет соседей. Поэтому вертикальный ритм держит Section, а блоки
 * внутри отвечают только за своё внутреннее пространство.
 *
 * ── Padding, а не margin ─────────────────────────────────────────────────
 *
 * У вертикальных margin соседей поля схлопываются: два блока по 48px дают
 * на стыке 48, а не 96. Предсказать итог можно, только зная, что стоит
 * рядом. Padding складывается честно и не зависит от соседей.
 *
 * ── Шкала ────────────────────────────────────────────────────────────────
 *
 * Отступы берутся из --space-*, а не из произвольных чисел: шаг 4px,
 * и страница не набирает «почти сорок восемь».
 *
 *   compact   32px   плотные экраны: настройки, дашборды
 *   normal    48px   по умолчанию
 *   spacious  64px   посадочные, где воздух — часть композиции
 */
declare const SPACING: {
    readonly none: "py-0";
    readonly compact: "py-[var(--space-8)]";
    readonly normal: "py-[var(--space-12)]";
    readonly spacious: "py-[var(--space-16)]";
};
/** Тон поверхности — разделитель секций, а не украшение. */
declare const SURFACE: {
    readonly transparent: "";
    readonly quiet: "bg-[color-mix(in_oklab,var(--muted)_45%,var(--background))]";
    readonly card: "bg-card";
};
/**
 * Ширина полотна. Роль, а не число: «уже для текста», «весь экран».
 *   narrow   768px  длинный текст и формы, где важна длина строки
 *   default 1024px  обычный контент: карточки, сетки, таблицы
 *   wide    1280px  плотные сетки из четырёх и больше колонок
 *   full      нет   блок сам управляет шириной
 */
declare const CONTAINER: {
    readonly narrow: "max-w-3xl";
    readonly default: "max-w-5xl";
    readonly wide: "max-w-7xl";
    readonly full: "max-w-none";
};
interface SectionProps extends Omit<React.ComponentProps<"section">, "title"> {
    /** Надзаголовок: короткая рубрика над основным текстом. */
    eyebrow?: React.ReactNode;
    title?: React.ReactNode;
    /** Подзаголовок под заголовком. */
    description?: React.ReactNode;
    /** Кнопки: справа от заголовка на широком экране, под ним на узком. */
    actions?: React.ReactNode;
    spacing?: keyof typeof SPACING;
    surface?: keyof typeof SURFACE;
    container?: keyof typeof CONTAINER;
    /** Выравнивание шапки: слева — обычная секция, по центру — герой. */
    align?: "start" | "center";
    /** Шапка сверху или слева от содержимого. */
    layout?: "stack" | "aside";
}
declare const Section: React.ForwardRefExoticComponent<Omit<SectionProps, "ref"> & React.RefAttributes<HTMLElement>>;
export { Section, SPACING as sectionSpacing, SURFACE as sectionSurface, CONTAINER as sectionContainer };
export type { SectionProps };
