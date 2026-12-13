import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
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
declare function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>): React.JSX.Element;
declare function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>): React.JSX.Element;
export { RadioGroup, RadioGroupItem };
