import * as React from "react";
/**
 * BrandSection — секция с градиентным фоном бренда.
 *
 * Композиция: BrandShader (hazeglow) на заднем слое, контент в стеклянной
 * плашке. Контент всегда читается: плашка полупрозрачная тёмная, а не
 * «стекло ради стекла».
 */
interface BrandSectionProps extends React.HTMLAttributes<HTMLElement> {
    /** Стеклянная плашка поверх градиента. */
    glass?: boolean;
    /** Показать только фон, без контента. */
    bare?: boolean;
    /** Запускать intro при появлении. */
    intro?: boolean;
}
declare const BrandSection: React.ForwardRefExoticComponent<BrandSectionProps & React.RefAttributes<HTMLDivElement>>;
export { BrandSection };
