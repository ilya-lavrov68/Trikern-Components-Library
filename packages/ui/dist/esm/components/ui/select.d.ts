import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
/**
 * Select — список выбора на Radix: полная поддержка клавиатуры
 * (↑/↓, Home/End, набор с клавиатуры), typeahead и aria-activedescendant.
 *
 *   const [value, setValue] = React.useState<string>()
 *   <Select value={value} onValueChange={setValue}>
 *     <SelectTrigger aria-label="Тариф"><SelectValue placeholder="Выберите тариф" /></SelectTrigger>
 *     <SelectContent>
 *       <SelectItem value="base">Базовый</SelectItem>
 *     </SelectContent>
 *   </Select>
 */
declare const Select: React.FC<SelectPrimitive.SelectProps>;
declare const SelectGroup: React.ForwardRefExoticComponent<SelectPrimitive.SelectGroupProps & React.RefAttributes<HTMLDivElement>>;
declare const SelectValue: React.ForwardRefExoticComponent<SelectPrimitive.SelectValueProps & React.RefAttributes<HTMLSpanElement>>;
declare function SelectTrigger({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>): React.JSX.Element;
declare function SelectContent({ className, children, position, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>): React.JSX.Element;
declare function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>): React.JSX.Element;
declare function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>): React.JSX.Element;
declare function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>): React.JSX.Element;
export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue, };
//# sourceMappingURL=select.d.ts.map