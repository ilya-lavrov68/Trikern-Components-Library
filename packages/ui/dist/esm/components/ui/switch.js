"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "../../lib/utils.js";
/**
 * Switch — переключатель на Radix (role="switch", aria-checked).
 * Включённый — акцентный primary, выключенный — secondary.
 * Reduced motion: переход отключается, состояние остаётся различимым по цвету.
 */
function Switch({ className, ...props }) {
    return (_jsx(SwitchPrimitive.Root, { "data-slot": "switch", className: cn("peer inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent shadow-xs outline-none", "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "disabled:cursor-not-allowed disabled:opacity-50", "motion-safe:transition-colors", className), ...props, children: _jsx(SwitchPrimitive.Thumb, { "data-slot": "switch-thumb", className: cn("pointer-events-none block size-4 rounded-full bg-background shadow-sm ring-0", "data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0.5", "motion-safe:transition-transform") }) }));
}
export { Switch };
//# sourceMappingURL=switch.js.map