"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BRAND_MARK_SURFACES = exports.BRAND_MARK_VARIANTS = void 0;
exports.BrandMark = BrandMark;
exports.squirclePath = squirclePath;
const jsx_runtime_1 = require("react/jsx-runtime");
const logo_data_1 = require("../../design-system/logo-data.js");
const utils_1 = require("../../lib/utils.js");
/**
 * BrandMark — логотип Trikern.
 *
 * Два режима, переключаются содержимым brand/logo.json:
 *
 * 1. Исходники дизайнера (`npm run logo:import`). SVG встраивается КАК ЕСТЬ,
 *    без перерисовки: геометрия, градиенты и обводки не меняются. Имя файла
 *    даёт имя варианта:
 *      WavidenceOriginal.svg → "original"
 *      Wavidence Black.svg   → "black"
 *      Wavidence White.svg   → "white"
 *
 * 2. Фолбэк — геометрический знак, собранный кодом (сквиркл + три луча).
 *    Включается, только если logo.json пуст: генератор не должен зависеть
 *    от наличия файлов дизайнера, но и подменять их не должен.
 *
 * Source: Figma Ih58BdyyPcyEgJUbOi2VvM, node 1:25 «Wavidence Original».
 */
const LOGO_SOURCE = logo_data_1.LOGO_SOURCE;
/** Есть ли исходники дизайнера. Переключает весь режим рендера. */
const HAS_SOURCE_LOGOS = Object.keys(LOGO_SOURCE).length > 0;
/** Имена вариантов, доступные в этой сборке (для документации и типов). */
exports.BRAND_MARK_VARIANTS = Object.keys(LOGO_SOURCE);
/* ── Фолбэк-знак: геометрия в системе 100×100 ─────────────────────────────── */
/** Центр, длина и толщина луча; плечи идут через 120°. */
const GLYPH = { center: 54, length: 40, thickness: 10 };
const GLYPH_ARMS = [0, 120, 240];
/** Поверхности фолбэк-знака: фон, глиф, кольцо. */
const FALLBACK_SURFACES = {
    brand: { bg: "var(--primary)", fg: "var(--primary-foreground)", ring: null },
    dark: { bg: "var(--surface-container-low)", fg: "var(--on-dark)", ring: "color-mix(in oklab, var(--on-dark) 8%, transparent)" },
    light: { bg: "var(--on-dark)", fg: "var(--ink)", ring: "color-mix(in oklab, var(--ink) 8%, transparent)" },
    mono: { bg: "transparent", fg: "currentColor", ring: null },
    outline: { bg: "transparent", fg: "currentColor", ring: "currentColor" },
};
exports.BRAND_MARK_SURFACES = FALLBACK_SURFACES;
/** Squircle-путь: superellipse с corner smoothing 0.6 (Figma iOS-стиль). */
function squirclePath(size, radius, smoothing) {
    const s = size;
    const r = Math.min(radius, size / 2);
    const c = r * (1 + smoothing * 0.28);
    const m = smoothing * 0.44;
    const k1 = c * (1 - m);
    const k2 = c * m;
    // Каждая сторона — прямой отрезок, каждый угол — две кубические КТ.
    const p = [
        `M ${r} 0`,
        `H ${s - r}`,
        `C ${s - r + k1} 0 ${s} ${r - k1} ${s} ${r}`,
        `V ${s - r}`,
        `C ${s} ${s - r + k1} ${s - r + k1} ${s} ${s - r} ${s}`,
        `H ${r}`,
        `C ${r - k1} ${s} 0 ${s - r + k1} 0 ${s - r}`,
        `V ${r}`,
        `C 0 ${r - k1} ${r - k1} 0 ${r} 0`,
        "Z",
    ];
    return p.join(" ");
}
/** Фолбэк-глиф: три капсулы из общего центра. */
function fallbackGlyph(fill) {
    return ((0, jsx_runtime_1.jsx)("g", { fill: fill, children: GLYPH_ARMS.map((rotate) => ((0, jsx_runtime_1.jsx)("rect", { x: GLYPH.center - GLYPH.thickness / 2, y: GLYPH.center - GLYPH.length, width: GLYPH.thickness, height: GLYPH.length, rx: GLYPH.thickness / 2, transform: rotate ? `rotate(${rotate} ${GLYPH.center} ${GLYPH.center})` : undefined }, rotate))) }));
}
/**
 * SVG дизайнера. Разметка приходит строкой из logo.json (конвертер уже
 * проверил: без <script>, on*-обработчиков и внешних ссылок).
 *
 * Вставляем через dangerouslySetInnerHTML: только так SVG сохраняется
 * байт в байт — React не должен переинтерпретировать атрибуты и пути.
 * Имя варианта при этом не участвует в разметке, поэтому XSS-поверхности
 * нет: контент приходит из репозитория, а не от пользователя.
 */
function SourceLogo({ variant, title }) {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("title", { children: title }), (0, jsx_runtime_1.jsx)("g", { dangerouslySetInnerHTML: { __html: variant.jsx } })] }));
}
function BrandMark({ variant = HAS_SOURCE_LOGOS ? "original" : "brand", size = 40, withWordmark = false, wordmark = "Trikern", className, wordmarkClassName, ...props }) {
    const source = LOGO_SOURCE[variant];
    const fallback = FALLBACK_SURFACES[variant] ?? FALLBACK_SURFACES.brand;
    const viewBox = source?.viewBox ?? "0 0 100 100";
    const svg = ((0, jsx_runtime_1.jsx)("svg", { width: size, height: size, viewBox: viewBox, role: "img", "aria-label": withWordmark ? undefined : wordmark, "aria-hidden": withWordmark ? true : undefined, "data-slot": "brand-mark", "data-variant": variant, "data-source": source ? "designer" : "fallback", className: (0, utils_1.cn)("shrink-0", className), ...props, children: source ? ((0, jsx_runtime_1.jsx)(SourceLogo, { variant: source, title: wordmark })) : ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [fallback.bg !== "transparent" && (0, jsx_runtime_1.jsx)("path", { d: squirclePath(100, 18, 0.6), fill: fallback.bg }), fallback.ring && ((0, jsx_runtime_1.jsx)("path", { d: squirclePath(100, 18, 0.6), fill: "none", stroke: fallback.ring, strokeWidth: "1" })), variant === "outline" ? ((0, jsx_runtime_1.jsx)("g", { fill: "none", stroke: fallback.fg, strokeWidth: "2", children: GLYPH_ARMS.map((rotate) => ((0, jsx_runtime_1.jsx)("rect", { x: GLYPH.center - GLYPH.thickness / 2, y: GLYPH.center - GLYPH.length, width: GLYPH.thickness, height: GLYPH.length, rx: GLYPH.thickness / 2, transform: rotate ? `rotate(${rotate} ${GLYPH.center} ${GLYPH.center})` : undefined }, rotate))) })) : (fallbackGlyph(fallback.fg))] })) }));
    if (!withWordmark)
        return svg;
    return ((0, jsx_runtime_1.jsxs)("span", { "data-slot": "brand-lockup", className: "inline-flex items-center gap-[0.6em]", children: [svg, (0, jsx_runtime_1.jsx)("span", { "data-slot": "brand-wordmark", className: (0, utils_1.cn)("font-heading font-extrabold tracking-tight leading-none", 
                // У исходников дизайнера нет понятия «поверхность»: цвет подписи
                // задаётся темой, а не вариантом логотипа.
                !source && variant === "light" && "text-ink", !source && variant === "dark" && "text-on-dark", (!source && variant === "brand") || source ? "text-foreground" : undefined, wordmarkClassName), children: wordmark })] }));
}
//# sourceMappingURL=brand-mark.js.map