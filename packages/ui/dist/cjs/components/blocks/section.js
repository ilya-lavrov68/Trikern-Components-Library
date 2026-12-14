"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sectionContainer = exports.sectionSurface = exports.sectionSpacing = exports.Section = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const utils_1 = require("../../lib/utils.js");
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
exports.sectionSpacing = SPACING;
/** Тон поверхности — разделитель секций, а не украшение. */
const SURFACE = {
    transparent: "",
    quiet: "bg-[color-mix(in_oklab,var(--muted)_45%,var(--background))]",
    card: "bg-card",
};
exports.sectionSurface = SURFACE;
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
exports.sectionContainer = CONTAINER;
const Section = React.forwardRef(function Section({ className, spacing = "normal", surface = "transparent", eyebrow, title, description, actions, container = "default", align = "start", layout = "stack", children, ...props }, ref) {
    const centered = align === "center" && layout === "stack";
    const header = ((0, jsx_runtime_1.jsxs)("header", { "data-slot": "section-header", className: (0, utils_1.cn)("flex gap-x-8 gap-y-4", 
        // aside: шапка — левая колонка на широком экране, строка сверху
        // на узком. Так читается длинная секция, где описание объясняет
        // то, что справа, а не предваряет его.
        layout === "aside"
            ? "flex-col lg:w-80 lg:shrink-0"
            : centered
                ? "flex-col items-center text-center"
                : "flex-col sm:flex-row sm:items-end sm:justify-between"), children: [(0, jsx_runtime_1.jsxs)("div", { className: (0, utils_1.cn)("flex flex-col gap-2", layout === "stack" && "min-w-0"), children: [eyebrow && ((0, jsx_runtime_1.jsx)("span", { "data-slot": "section-eyebrow", className: "font-ui text-micro font-medium tracking-wider text-muted-foreground uppercase", children: eyebrow })), title && ((0, jsx_runtime_1.jsx)("h2", { "data-slot": "section-title", className: "font-heading text-h2 font-extrabold tracking-tight text-balance text-foreground", children: title })), description && ((0, jsx_runtime_1.jsx)("p", { "data-slot": "section-description", className: (0, utils_1.cn)("text-lead text-muted-foreground", layout === "stack" && "max-w-2xl"), children: description }))] }), actions && ((0, jsx_runtime_1.jsx)("div", { "data-slot": "section-actions", className: (0, utils_1.cn)("flex flex-wrap items-center gap-3", layout === "stack" && !centered && "sm:shrink-0"), children: actions }))] }));
    const hasHeader = Boolean(eyebrow || title || description || actions);
    return ((0, jsx_runtime_1.jsx)("section", { ref: ref, "data-slot": "section", "data-spacing": spacing, className: (0, utils_1.cn)(SPACING[spacing], SURFACE[surface], "w-full", className), ...props, children: (0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)("mx-auto w-full px-5 sm:px-8", CONTAINER[container]), children: layout === "aside" ? ((0, jsx_runtime_1.jsxs)("div", { className: "flex flex-col gap-8 lg:flex-row lg:items-start", children: [hasHeader && header, (0, jsx_runtime_1.jsx)("div", { className: "flex min-w-0 flex-1 flex-col gap-6", children: children })] })) : ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [hasHeader && (0, jsx_runtime_1.jsx)("div", { className: (0, utils_1.cn)(children && "pb-8"), children: header }), children && (0, jsx_runtime_1.jsx)("div", { className: "flex flex-col gap-6", children: children })] })) }) }));
});
exports.Section = Section;