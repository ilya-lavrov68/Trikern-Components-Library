import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Marker — маленькая пометка-статус: источник ответа, шаг процесса,
 * тип записи.
 *
 *   <Marker variant="success">Проверено</Marker>
 *   <Marker variant="warning" icon={<Clock />}>В обработке</Marker>
 *
 * Отличие от Badge: Badge — для счётчиков и категорий (цветной фон,
 * заметный), Marker — служебная метка в строке текста (точка + подпись,
 * тише). Не ставьте больше двух Marker в одной строке — смысл теряется.
 *
 * Цвет не единственный сигнал: текст внутри должен называть статус.
 */
declare const markerVariants: (props?: ({
    variant?: "default" | "success" | "warning" | "info" | "danger" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function Marker({ className, variant, icon, children, ...props }: React.ComponentProps<"span"> & VariantProps<typeof markerVariants> & {
    icon?: React.ReactNode;
}): React.JSX.Element;
export { Marker };
//# sourceMappingURL=marker.d.ts.map