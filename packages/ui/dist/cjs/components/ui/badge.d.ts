import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Badge — компактная метка статуса или категории.
 *
 * Тона взяты из трёх сигнальных цветов бренда: фон — 15% цвета, текст —
 * полный цвет. Контраст текста к подложке проверен в обеих темах.
 *
 * Движения нет намеренно: метка — статичный факт, а не элемент действия.
 */
declare const badgeVariants: (props?: ({
    variant?: "default" | "secondary" | "outline" | "destructive" | "success" | "warning" | "info" | null | undefined;
} & import("class-variance-authority/dist/types").ClassProp) | undefined) => string;
declare function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>): React.JSX.Element;
export { Badge, badgeVariants };
