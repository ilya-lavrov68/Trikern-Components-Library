"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RadioGroup = RadioGroup;
exports.RadioGroupItem = RadioGroupItem;
const jsx_runtime_1 = require("react/jsx-runtime");
const RadioGroupPrimitive = require("@radix-ui/react-radio-group");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * RadioGroup — группа одиночного выбора на Radix.
 *
 * Навигация стрелками ↑/↓/←/→ переключает значение (roving tabindex),
 * Tab заходит в группу одним нажатием — так работает role="radiogroup".
 *
 * Точка внутри прорастает за instant: выбор уже сделан, и задерживать
 * подтверждение нельзя. Кольцо и цвет идут за fast.
 *
 *   <RadioGroup defaultValue="monthly" onValueChange={setPeriod}>
 *     <div className="flex items-center gap-2">
 *       <RadioGroupItem value="monthly" id="monthly" />
 *       <Label htmlFor="monthly">Месяц</Label>
 *     </div>
 *   </RadioGroup>
 */
function RadioGroup({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(RadioGroupPrimitive.Root, { "data-slot": "radio-group", className: (0, utils_1.cn)("grid gap-2.5", className), ...props }));
}
function RadioGroupItem({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(RadioGroupPrimitive.Item, { "data-slot": "radio-group-item", className: (0, utils_1.cn)("aspect-square size-4 shrink-0 rounded-full border border-input bg-card outline-none", "hover:border-[color-mix(in_oklab,var(--input)_55%,var(--foreground))]", "transition-[color,background-color,border-color]", "duration-[var(--motion-fast)] ease-[var(--ease-brand)]", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45", "disabled:cursor-not-allowed disabled:opacity-50", "aria-invalid:border-destructive aria-invalid:ring-destructive/25", "data-[state=checked]:border-primary data-[state=checked]:text-primary", className), ...props, children: (0, jsx_runtime_1.jsx)(RadioGroupPrimitive.Indicator, { "data-slot": "radio-group-indicator", className: (0, utils_1.cn)("relative flex size-full items-center justify-center", "animate-in zoom-in-50 duration-[var(--motion-instant)] ease-[var(--ease-brand-emphasis)]", "motion-reduce:animate-none"), children: (0, jsx_runtime_1.jsx)(lucide_react_1.Circle, { className: "size-2 fill-current stroke-none" }) }) }));
}