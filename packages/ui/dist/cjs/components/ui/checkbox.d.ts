import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
/**
 * Checkbox — флажок на Radix.
 *
 * indeterminate поддерживается («частично выбрано» в древовидных списках):
 *   <Checkbox checked="indeterminate" />
 *
 * Галочка не появляется рывком: она прорастает из 60% за 90 мс. Это
 * единственное движение — сам квадрат меняет цвет за fast. Клик по label
 * с htmlFor переключает флажок, фокус-кольцо видно с клавиатуры.
 */
declare function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>): React.JSX.Element;
export { Checkbox };
