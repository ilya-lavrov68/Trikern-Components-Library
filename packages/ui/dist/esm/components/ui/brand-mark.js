"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { cn } from "../../lib/utils.js";
/**
 * BrandMark — логотип Trikern.
 *
 * Сквиркл 100×100 (corner smoothing 0.6) с тремя «волнами».
 * Векторно: путь сквиркла генерируетс из radius/smoothing, поэтому
 * логотип масштабируется без потерь на любой размер.
 *
 * Варианты:
 *   brand    — синий фон, светлый глиф (по умолчанию)
 *   dark     — тёмная поверхность (surface-container-low)
 *   light    — светлый фон (on-dark), тёмный глиф (ink)
 *   mono     — currentColor (для водяных знаков, пресс-китов)
 *   outline  — только контур
 *
 * Source: Figma Ih58BdyyPcyEgJUbOi2VvM, node 1:25 «Wavidence Original».
 */
const SURFACES = {
    brand: { bg: "var(--primary)", fg: "var(--primary-foreground)", ring: null },
    dark: { bg: "var(--surface-container-low)", fg: "var(--on-dark)", ring: "color-mix(in oklab, var(--on-dark) 8%, transparent)" },
    light: { bg: "var(--on-dark)", fg: "var(--ink)", ring: "color-mix(in oklab, var(--ink) 8%, transparent)" },
    mono: { bg: "transparent", fg: "currentColor", ring: null },
    outline: { bg: "transparent", fg: "currentColor", ring: "currentColor" },
};
/** Squircle-путь: superellipse с corner smoothing 0.6 (Figma iOS-стиль). */
function squirclePath(size, radius, smoothing) {
    const r = Math.min(radius, size / 2);
    const s = size;
    // Figma corner smoothing aproximation: контрольные точки в долях радиуса.
    const c = r * (1 + smoothing * 0.28);
    const m = smoothing * 0.44;
    const k1 = c * (1 - m);
    const k2 = c * m;
    const p = [
        `M ${r} 0`,
        `H ${s - r}`,
        `C ${s - r + k1} 0 ${s - k2} ${k2} ${s} ${r - k1 + k2}`,
        `C ${s - k2 / 2} ${s - r + k1 + k2 / 2} ${s - r + k1} ${s} ${s - r} ${s}`,
        `H ${r}`,
        `C ${r - k1} ${s} ${k2} ${s - k2} 0 ${s - r + k1 - k2}`,
        `C ${k2 / 2} ${r - k1 - k2 / 2} ${r - k1} 0 ${r} 0`,
        "Z",
    ];
    return p.join(" ");
}
function BrandMark({ variant = "brand", size = 40, withWordmark = false, wordmark = "Trikern", className, wordmarkClassName, ...props }) {
    const surface = SURFACES[variant];
    const id = React.useId();
    const glyph = (_jsxs("g", { fill: surface.fg, children: [_jsx("rect", { x: "45", y: "34", width: "10", height: "34", rx: "5" }), _jsx("rect", { x: "22.5", y: "49", width: "34", height: "27", rx: "10", transform: "rotate(-2.15 39.5 62.5)" }), _jsx("rect", { x: "43.5", y: "49", width: "34", height: "27", rx: "10", transform: "rotate(2.15 60.5 62.5)" })] }));
    const svg = (_jsxs("svg", { width: size, height: size, viewBox: "0 0 100 100", role: "img", "aria-label": withWordmark ? undefined : wordmark, "aria-hidden": withWordmark ? true : undefined, "data-slot": "brand-mark", "data-variant": variant, className: cn("shrink-0", className), ...props, children: [surface.bg !== "transparent" && (_jsx("path", { d: squirclePath(100, 18, 0.6), fill: surface.bg })), surface.ring && (_jsx("path", { d: squirclePath(100, 18, 0.6), fill: "none", stroke: surface.ring, strokeWidth: "1" })), variant === "outline" && (_jsx("path", { d: squirclePath(100, 18, 0.6), fill: "none", stroke: surface.fg, strokeWidth: "2" })), variant === "outline" ? (_jsxs("g", { fill: "none", stroke: surface.fg, strokeWidth: "2", children: [_jsx("rect", { x: "45", y: "34", width: "10", height: "34", rx: "5" }), _jsx("rect", { x: "22.5", y: "49", width: "34", height: "27", rx: "10", transform: "rotate(-2.15 39.5 62.5)" }), _jsx("rect", { x: "43.5", y: "49", width: "34", height: "27", rx: "10", transform: "rotate(2.15 60.5 62.5)" })] })) : (glyph), _jsx("title", { hidden: true, id: `${id}-title`, children: wordmark })] }));
    if (!withWordmark)
        return svg;
    return (_jsxs("span", { "data-slot": "brand-lockup", className: "inline-flex items-center gap-[0.6em]", children: [svg, _jsx("span", { "data-slot": "brand-wordmark", className: cn("font-heading font-extrabold tracking-tight leading-none", variant === "light" && "text-ink", variant === "dark" && "text-on-dark", variant === "brand" && "text-foreground", wordmarkClassName), children: wordmark })] }));
}
export { BrandMark, squirclePath, SURFACES as BRAND_MARK_SURFACES };
//# sourceMappingURL=brand-mark.js.map