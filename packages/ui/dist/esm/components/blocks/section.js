import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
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
const SPACING = {
    none: "py-0",
    compact: "py-[var(--space-8)]",
    normal: "py-[var(--space-12)]",
    spacious: "py-[var(--space-16)]",
};
/** Тон поверхности — разделитель секций, а не украшение. */
const SURFACE = {
    transparent: "",
    quiet: "bg-[color-mix(in_oklab,var(--muted)_45%,var(--background))]",
    card: "bg-card",
};
/**
 * Ширина полотна. Роль, а не число: «уже для текста», «весь экран».
 *   narrow   768px  длинный текст и формы, где важна длина строки
 *   default 1024px  обычный контент: карточки, сетки, таблицы
 *   wide    1280px  плотные сетки из четырёх и больше колонок
 *   full      нет   блок сам управляет шириной
 */
const CONTAINER = {
    narrow: "max-w-3xl",
    default: "max-w-5xl",
    wide: "max-w-7xl",
    full: "max-w-none",
};
const Section = React.forwardRef(function Section({ className, spacing = "normal", surface = "transparent", eyebrow, title, description, actions, container = "default", align = "start", layout = "stack", children, ...props }, ref) {
    const centered = align === "center" && layout === "stack";
    const header = (_jsxs("header", { "data-slot": "section-header", className: cn("flex gap-x-8 gap-y-4", 
        // aside: шапка — левая колонка на широком экране, строка сверху
        // на узком. Так читается длинная секция, где описание объясняет
        // то, что справа, а не предваряет его.
        layout === "aside"
            ? "flex-col lg:w-80 lg:shrink-0"
            : centered
                ? "flex-col items-center text-center"
                : "flex-col sm:flex-row sm:items-end sm:justify-between"), children: [_jsxs("div", { className: cn("flex flex-col gap-2", layout === "stack" && "min-w-0"), children: [eyebrow && (_jsx("span", { "data-slot": "section-eyebrow", className: "font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase", children: eyebrow })), title && (_jsx("h2", { "data-slot": "section-title", className: "font-heading text-h2 font-extrabold tracking-tight text-balance text-foreground", children: title })), description && (_jsx("p", { "data-slot": "section-description", className: cn("text-lead text-muted-foreground", layout === "stack" && "max-w-2xl"), children: description }))] }), actions && (_jsx("div", { "data-slot": "section-actions", className: cn("flex flex-wrap items-center gap-3", layout === "stack" && !centered && "sm:shrink-0"), children: actions }))] }));
    const hasHeader = Boolean(eyebrow || title || description || actions);
    return (_jsx("section", { ref: ref, "data-slot": "section", "data-spacing": spacing, className: cn(SPACING[spacing], SURFACE[surface], "w-full", className), ...props, children: _jsx("div", { className: cn("mx-auto w-full px-5 sm:px-8", CONTAINER[container]), children: layout === "aside" ? (_jsxs("div", { className: "flex flex-col gap-8 lg:flex-row lg:items-start", children: [hasHeader && header, _jsx("div", { className: "flex min-w-0 flex-1 flex-col gap-6", children: children })] })) : (_jsxs(_Fragment, { children: [hasHeader && _jsx("div", { className: cn(children && "pb-8"), children: header }), children && _jsx("div", { className: "flex flex-col gap-6", children: children })] })) }) }));
});
export { Section, SPACING as sectionSpacing, SURFACE as sectionSurface, CONTAINER as sectionContainer };