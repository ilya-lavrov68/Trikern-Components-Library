import * as React from "react";
/**
 * BrandShader — живой shimmer-шейдер бренда (WebGL2).
 *
 * Идея и параметры — из Helium Prism (`imputnet/helium-prism`, GPL-3.0):
 * полосы шириной ~65px, волновые фазы по каждой полосе, вертикальный
 * градиент подсветки, зерно (grain), intro-анимация и emphasize. Реализация
 * независимая: один instanced-драйвер, без ogl/gl-matrix-зависимостей.
 *
 * Поведение:
 *  - `prefers-reduced-motion` → один статичный кадр (без rAF);
 *  - WebGL2 недоступен → CSS-фолбэк с тем же градиентом;
 *  - IntersectionObserver останавливает рендер вне вьюпорта;
 *  - `theme` reactivity: слушает смену .dark / [data-theme] и пересчитывает
 *    цвета старта/хайлайта.
 *
 * API: forwardRef с imperative handle { intro(), emphasize() }.
 */
type Palette = {
    /** Цвет полос. */
    start: string;
    /** Цвет блика (хайлайта). */
    highlight: string;
    /** Базовая прозрачность (idle). */
    alpha: number;
    /** Прозрачность intro. */
    introAlpha: number;
    /** Зерно: сила, яркость, контраст, насыщенность. */
    grain: {
        alpha: number;
        luminance: number;
        contrast: number;
        saturation: number;
    };
};
declare const DEFAULTS: Palette;
export interface BrandShaderHandle {
    intro: () => void;
    emphasize: () => void;
}
interface BrandShaderProps extends React.HTMLAttributes<HTMLDivElement> {
    palette?: Partial<Palette>;
    /** Фон приложения: фиксирует канвас на весь экран. */
    background?: boolean;
    /** Запустить intro при монтировании. */
    introOnMount?: boolean;
    /** Не рендерить (например, для SSR-снапшотов). */
    paused?: boolean;
}
declare const BrandShader: React.ForwardRefExoticComponent<BrandShaderProps & React.RefAttributes<BrandShaderHandle>>;
export { BrandShader, DEFAULTS as BRAND_SHADER_DEFAULTS };
export type { Palette as BrandShaderPalette };
//# sourceMappingURL=brand-shader.d.ts.map