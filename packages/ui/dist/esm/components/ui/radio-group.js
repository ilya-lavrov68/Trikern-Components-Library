"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle } from "lucide-react";
import { cn } from "../../lib/utils.js";
/**
 * RadioGroup — группа одиночного выбора на Radix.
 * Навигация стрелками ↑/↓/←/→ переключает значение (roving tabindex),
 * Tab заходит в группу одним нажатием — так работает role="radiogroup".
 *
 *   <RadioGroup defaultValue="monthly" onValueChange={setPeriod}>
 *     <div className="flex items-center gap-2">
 *       <RadioGroupItem value="monthly" id="monthly" />
 *       <Label htmlFor="monthly">Месяц</Label>
 *     </div>
 *   </RadioGroup>
 */
function RadioGroup({ className, ...props }) {
    return (_jsx(RadioGroupPrimitive.Root, { "data-slot": "radio-group", className: cn("grid gap-2.5", className), ...props }));
}
function RadioGroupItem({ className, ...props }) {
    return (_jsx(RadioGroupPrimitive.Item, { "data-slot": "radio-group-item", className: cn("aspect-square size-4 shrink-0 rounded-full border border-input shadow-xs outline-none", "bg-background motion-safe:transition-[color,box-shadow,background-color]", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "disabled:cursor-not-allowed disabled:opacity-50", "aria-invalid:border-destructive aria-invalid:ring-destructive/20", "data-[state=checked]:border-primary data-[state=checked]:text-primary", className), ...props, children: _jsx(RadioGroupPrimitive.Indicator, { "data-slot": "radio-group-indicator", className: "relative flex size-full items-center justify-center", children: _jsx(Circle, { className: "size-2 fill-current stroke-none" }) }) }));
}
export { RadioGroup, RadioGroupItem };
//# sourceMappingURL=radio-group.js.map