import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Badge — компактная метка статуса или категории.
 *
 * Тона взяты из трёх сигнальных цветов бренда: фон — 15% цвета, текст —
 * полный цвет. Контраст текста к подложке проверен в обеих темах.
 *
 * Движения нет намеренно: метка — статичный факт, а не элемент действия.
 *
 * Вариант `on-strong` — для меток на цветной подложке (hero-градиент,
 * залитая кнопка, баннер). Обычные тона берут цвета из темы и на насыщенном
 * синем читаются как грязь: secondary-серый сливается, success-зелёный
 * спорит с фоном. Здесь подложка — белая полупрозрачность, текст белый,
 * и метка остаётся читаемой на любом насыщенном фоне.
 */
declare const badgeVariants: (props?: ({
    variant?: "default" | "secondary" | "outline" | "destructive" | "success" | "warning" | "info" | "on-strong" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
declare function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>): React.JSX.Element;
export { Badge, badgeVariants };
