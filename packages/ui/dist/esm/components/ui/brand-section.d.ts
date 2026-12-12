import * as React from "react";
/**
 * BrandSection — секция с живым shimmer-фоном.
 *
 * Композиция: BrandShader на заднем слое, контент в стеклянной плашке.
 * `emphasis` — перемотка волны (как Emphasize в Helium Prism).
 */
interface BrandSectionProps extends React.HTMLAttributes<HTMLElement> {
    /** Стеклянная плашка поверх шейдера. */
    glass?: boolean;
    /** Показать шейдер только на фоне секции, без контента. */
    bare?: boolean;
    /** Запускать intro при появлении. */
    intro?: boolean;
}
declare const BrandSection: React.ForwardRefExoticComponent<BrandSectionProps & React.RefAttributes<HTMLDivElement>>;
/** Императивный ре-фаеринг: `<BrandSection emphasisOnClick>` не нужен — используйте ref на BrandShader. */
export { BrandSection };
//# sourceMappingURL=brand-section.d.ts.map