/**
 * Типы исходников логотипа. Отдельный файл, чтобы logo-data.ts (генерируемый)
 * не тянул за собой ничего лишнего. Правится руками, сборкой не перезаписывается.
 */
export interface LogoVariantSource {
    /** Система координат из исходного SVG. */
    viewBox: string;
    width?: string | null;
    height?: string | null;
    /** Цвета, найденные в файле — для отчёта при импорте. */
    colors?: string[];
    /** SVG-фрагмент без внешнего <svg>, уже проверенный конвертером. */
    jsx: string;
    /** Размер исходного файла — справочно. */
    bytes?: number;
}
export type LogoSourceMap = Record<string, LogoVariantSource>;
//# sourceMappingURL=logo-types.d.ts.map