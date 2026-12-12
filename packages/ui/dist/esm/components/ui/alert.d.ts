import * as React from "react";
import { type VariantProps } from "class-variance-authority";
/**
 * Alert — статичный блок статуса (в отличие от Toast не исчезает).
 * Иконка выбирается по варианту; ошибка получает role="alert",
 * остальные — role="status", чтобы скринридер озвучивал их мягче.
 */
declare const alertVariants: (props?: ({
    variant?: "default" | "destructive" | "success" | "warning" | "info" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
declare function Alert({ className, variant, icon, children, ...props }: React.ComponentProps<"div"> & VariantProps<typeof alertVariants> & {
    /** Передать false, чтобы убрать иконку; свой компонент — чтобы заменить. */
    icon?: React.ReactNode | false;
}): React.JSX.Element;
declare function AlertTitle({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
declare function AlertDescription({ className, ...props }: React.ComponentProps<"p">): React.JSX.Element;
export { Alert, AlertDescription, AlertTitle, alertVariants };
//# sourceMappingURL=alert.d.ts.map