import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
/**
 * Checkbox — флажок на Radix.
 * indeterminate поддерживается («частично выбрано» в древовидных списках):
 *   <Checkbox checked="indeterminate" />
 * Фокус-кольцо видно с клавиатуры, клик по label с htmlFor переключает флажок.
 */
declare function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>): React.JSX.Element;
export { Checkbox };
//# sourceMappingURL=checkbox.d.ts.map