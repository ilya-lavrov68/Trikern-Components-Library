import * as React from "react";
/**
 * BrandShader — бумажный градиент бренда (WebGL2).
 *
 * Не shimmer и не полосы: плотная старая бумага. Зерно лежит в самом
 * материале — свет ломается на волокнах, а не наклеен поверх картинки.
 *
 * Как это устроено (та же школа, что grainy-градиенты hazeglow):
 *
 *  1. **Domain warp.** Цвет выбирается по медленно плывущему gradient
 *     noise (Перлин), а координаты перед выборкой сдвигаются двумя
 *     октавами шума: крупной (клочья) и мелкой (волокна). Отсюда неровные,
 *     «мятые» переходы вместо математически ровного градиента.
 *  2. **Палитра бренда.** Тень → бренд-синий → светлее → блик (все точки —
 *     токены темы), смешивание в Oklab: переход не уходит в грязь, как при
 *     линейном RGB-миксе.
 *  3. **Зерно в две октавы.** Мелкое (по пикселю) — «песок», крупное —
 *     пятна плотности. На светлых участках зерно слабее: так ведёт себя
 *     настоящая бумага под светом.
 *  4. **Волокна.** Анизотропный шум с растяжением по X — штрихи, которые
 *     видны только вблизи. Это и отличает бумагу от шума с камеры.
 *
 * Поведение:
 *  - `prefers-reduced-motion` → один статичный кадр, без rAF;
 *  - WebGL2 недоступен → CSS-фон с тем же градиентом;
 *  - IntersectionObserver останавливает рендер вне вьюпорта;
 *  - масштаб зерна привязан к короткой стороне — на любом экране одинаков.
 *
 * API: forwardRef с imperative handle { intro(), emphasize() }.
 */
type Palette = {
    /** Глубокая тень листа (тёмный край). */
    deep: string;
    /** Базовый цвет (синий бренда). */
    start: string;
    /** Середина градиента. */
    mid: string;
    /** Светлый участок/блик. */
    highlight: string;
    /** Сила зерна 0..1. */
    grain: number;
    /** Плотность волокон 0..1. */
    fiber: number;
    /** Масштаб крупных клякс (меньше — крупнее пятна). */
    scale: number;
    /** Непрозрачность всего слоя. */
    alpha: number;
};
declare const DEFAULTS: Palette;
export interface BrandShaderHandle {
    /** Проиграть появление заново. */
    intro: () => void;
    /** Встряхнуть: движение временно ускоряется. */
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