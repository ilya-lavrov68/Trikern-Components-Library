import * as React from "react";
/** Имена вариантов, доступные в этой сборке (для документации и типов). */
export declare const BRAND_MARK_VARIANTS: string[];
/** Поверхности фолбэк-знака: фон, глиф, кольцо. */
declare const FALLBACK_SURFACES: {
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
type FallbackVariant = keyof typeof FALLBACK_SURFACES;
/**
 * Тип варианта. Исходники дизайнера публикуются как строковый union:
 * опечатка в имени варианта ловится tsc, а не превращается в пустой <svg>.
 * Фолбэки добавлены всегда — компонент не должен ломаться без логотипов.
 */
export type BrandMarkVariant = FallbackVariant | "original" | "black" | "white" | (string & {});
/** Squircle-путь: superellipse с corner smoothing 0.6 (Figma iOS-стиль). */
declare function squirclePath(size: number, radius: number, smoothing: number): string;
interface BrandMarkProps extends Omit<React.SVGProps<SVGSVGElement>, "variant"> {
    /** Имя варианта: "original" | "black" | "white" (из импортированных файлов). */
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
export { BrandMark, squirclePath, FALLBACK_SURFACES as BRAND_MARK_SURFACES };
//# sourceMappingURL=brand-mark.d.ts.map