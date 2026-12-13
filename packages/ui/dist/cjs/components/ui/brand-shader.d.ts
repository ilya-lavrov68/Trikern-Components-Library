import * as React from "react";
import { type GradientConfig } from "hazeglow";
/**
 * BrandShader — градиентный фон бренда.
 *
 * **За шейдеры отвечает hazeglow, не мы.** Свой GLSL не пишем и не
 * поддерживаем: пакет `hazeglow` рисует на WebGL2, умеет grain, мягкое
 * движение и меш-градиенты, смешивает цвета в Oklab и стоит ~13 КБ.
 * Здесь — только обёртка: она переводит токены бренда в конфиг и держит
 * стабильный API (`intro`, `emphasize`), чтобы страницы не зависели от
 * деталей библиотеки.
 *
 * Палитра берётся из CSS-переменных (hazeglow принимает `oklch()` и
 * `var(--token)`), поэтому фон автоматически следует за темой и не
 * содержит ни одного зашитого цвета.
 *
 * Если WebGL2 недоступен — рисуем тот же градиент обычным CSS. Контент
 * никогда не оказывается на пустом фоне.
 */
export interface BrandShaderHandle {
    /** Перезапустить появление. */
    intro: () => void;
    /** Встряхнуть: движение на короткое время ускоряется. */
    emphasize: () => void;
}
interface BrandShaderProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Интенсивность зерна 0..1. */
    grain?: number;
    /** Скорость движения 0..2 (0 — статичная картинка). */
    speed?: number;
    /** Фон приложения: фиксирует канвас на весь экран. */
    background?: boolean;
    /** Стартовать с появления. */
    introOnMount?: boolean;
    /** Не рендерить (для SSR-снапшотов и тестов). */
    paused?: boolean;
}
/** Базовый конфиг: мягкий меш в цветах бренда, без «каши». */
declare const BRAND_CONFIG: GradientConfig;
declare const BrandShader: React.ForwardRefExoticComponent<BrandShaderProps & React.RefAttributes<BrandShaderHandle>>;
export { BrandShader, BRAND_CONFIG as BRAND_SHADER_CONFIG };
export type { GradientConfig as BrandShaderConfig };
