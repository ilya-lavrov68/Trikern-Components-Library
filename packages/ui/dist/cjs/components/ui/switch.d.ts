import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
/**
 * Switch — переключатель на Radix (role="switch", aria-checked).
 *
 * Включён — акцентный primary, выключен — input. Ручка едет за fast с
 * лёгким перелётом (ease-emphasis): 14px хода — единственное место, где
 * отскок читается как «щёлкнуло», а не как анимация ради анимации.
 * Цвет трека идёт тем же временем, но без перелёта.
 * Reduced motion: движение отключается, состояние различимо по цвету и позиции.
 */
declare function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>): React.JSX.Element;
export { Switch };
