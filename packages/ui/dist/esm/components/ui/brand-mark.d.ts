import * as React from "react";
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
declare const SURFACES: {
    readonly brand: {
        readonly bg: "var(--primary)";
        readonly fg: "var(--primary-foreground)";
        readonly ring: null;
    };
    readonly dark: {
        readonly bg: "var(--surface-container-low)";
        readonly fg: "var(--on-dark)";
        readonly ring: "color-mix(in oklab, var(--on-dark) 8%, transparent)";
    };
    readonly light: {
        readonly bg: "var(--on-dark)";
        readonly fg: "var(--ink)";
        readonly ring: "color-mix(in oklab, var(--ink) 8%, transparent)";
    };
    readonly mono: {
        readonly bg: "transparent";
        readonly fg: "currentColor";
        readonly ring: null;
    };
    readonly outline: {
        readonly bg: "transparent";
        readonly fg: "currentColor";
        readonly ring: "currentColor";
    };
};
export type BrandMarkVariant = keyof typeof SURFACES;
/** Squircle-путь: superellipse с corner smoothing 0.6 (Figma iOS-стиль). */
declare function squirclePath(size: number, radius: number, smoothing: number): string;
interface BrandMarkProps extends Omit<React.SVGProps<SVGSVGElement>, "variant"> {
    variant?: BrandMarkVariant;
    /** Размер в px (квадрат). */
    size?: number;
    /** Показать подпись «Trikern» рядом. */
    withWordmark?: boolean;
    /** Подпись справа (если withWordmark). */
    wordmark?: string;
    /** Классы для подписи. */
    wordmarkClassName?: string;
}
declare function BrandMark({ variant, size, withWordmark, wordmark, className, wordmarkClassName, ...props }: BrandMarkProps): React.JSX.Element;
export { BrandMark, squirclePath, SURFACES as BRAND_MARK_SURFACES };
//# sourceMappingURL=brand-mark.d.ts.map