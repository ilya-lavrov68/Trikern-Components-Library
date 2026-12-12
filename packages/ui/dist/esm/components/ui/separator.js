"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "../../lib/utils.js";
/**
 * Separator — разделитель на Radix (role="separator", aria-orientation).
 * Декоративный по умолчанию: не попадает в дерево доступности,
 * пока не передан decorative={false}.
 */
function Separator({ className, orientation = "horizontal", decorative = true, ...props }) {
    return (_jsx(SeparatorPrimitive.Root, { "data-slot": "separator", decorative: decorative, orientation: orientation, className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className), ...props }));
}
export { Separator };
//# sourceMappingURL=separator.js.map