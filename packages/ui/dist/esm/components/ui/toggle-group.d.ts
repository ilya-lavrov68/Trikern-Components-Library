import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { Toggle } from "./toggle.js";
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
declare const ToggleGroup: React.ForwardRefExoticComponent<(Omit<ToggleGroupPrimitive.ToggleGroupSingleProps & React.RefAttributes<HTMLDivElement>, "ref"> | Omit<ToggleGroupPrimitive.ToggleGroupMultipleProps & React.RefAttributes<HTMLDivElement>, "ref">) & React.RefAttributes<HTMLDivElement>>;
declare function ToggleGroupItem({ className, variant, size, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & {
    variant?: React.ComponentProps<typeof Toggle>["variant"];
    size?: React.ComponentProps<typeof Toggle>["size"];
}): React.JSX.Element;
export { ToggleGroup, ToggleGroupItem };
//# sourceMappingURL=toggle-group.d.ts.map