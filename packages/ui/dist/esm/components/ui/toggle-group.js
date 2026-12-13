"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cn } from "../../lib/utils.js";
import { toggleVariants } from "./toggle.js";
/**
 * ToggleGroup — ряд переключателей, где выбран ровно один (или несколько).
 *
 *   <ToggleGroup type="single" value={view} onValueChange={setView}>
 *     <ToggleGroupItem value="grid" aria-label="Сетка"><LayoutGrid /></ToggleGroupItem>
 *     <ToggleGroupItem value="list" aria-label="Список"><List /></ToggleGroupItem>
 *   </ToggleGroup>
 *
 * type="single" — режим с одним выбором; нажмите на выбранный ещё раз,
 * чтобы снять. type="multiple" — несколько одновременно (форматирование).
 *
 * Отличие от ButtonGroup: ButtonGroup просто склеивает кнопки, не храня
 * выбора. Если состояние режима надо хранить — ToggleGroup. Если это
 * переходы между страницами, берите Tabs.
 *
 * Навигация стрелками работает из коробки: Tab попадает в группу один раз,
 * дальше стрелки двигают выбор.
 */
const ToggleGroup = React.forwardRef(({ className, orientation = "horizontal", ...props }, ref) => (_jsx(ToggleGroupPrimitive.Root, { ref: ref, "data-slot": "toggle-group", orientation: orientation, className: cn("flex items-center gap-1", orientation === "vertical" && "flex-col", className), ...props })));
ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;
function ToggleGroupItem({ className, variant, size, ...props }) {
    return (_jsx(ToggleGroupPrimitive.Item, { "data-slot": "toggle-group-item", 
        // Движение наследуется от toggleVariants: те же duration-[var(--motion-fast)]
        // и easing — группа не должна «плыть» иначе, чем отдельный Toggle.
        className: cn(toggleVariants({ variant, size }), "min-w-0 shrink-0 px-2.5", className), ...props }));
}
export { ToggleGroup, ToggleGroupItem };