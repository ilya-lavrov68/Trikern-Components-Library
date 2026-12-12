import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { Dialog } from "./dialog.js";
/**
 * Command — палитра команд и поиск по списку.
 *
 *   <Command>
 *     <CommandInput placeholder="Поиск или команда…" />
 *     <CommandList>
 *       <CommandEmpty>Ничего не найдено</CommandEmpty>
 *       <CommandGroup heading="Действия">
 *         <CommandItem onSelect={save}>Сохранить</CommandItem>
 *       </CommandGroup>
 *     </CommandList>
 *   </Command>
 *
 * Отличие от Select: пользователь не выбирает из известного списка, а
 * ищет — есть ввод, фильтрация, группы и нечёткое совпадение. Отличие от
 * Combobox: Command самодостаточен (палитра по ⌘K), Combobox — поле с
 * выпадающим списком.
 *
 * Фильтрация по умолчанию нечувствительна к опечаткам в начале слова;
 * CommandDialog — готовое модальное окно для ⌘K.
 */
declare function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>): React.JSX.Element;
declare function CommandDialog({ title, description, children, ...props }: React.ComponentProps<typeof Dialog> & {
    title?: string;
    description?: string;
}): React.JSX.Element;
declare function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>): React.JSX.Element;
declare function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>): React.JSX.Element;
declare function CommandEmpty({ ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>): React.JSX.Element;
declare function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>): React.JSX.Element;
declare function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>): React.JSX.Element;
declare function CommandItem({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>): React.JSX.Element;
declare function CommandShortcut({ className, ...props }: React.ComponentProps<"span">): React.JSX.Element;
export { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut, };
//# sourceMappingURL=command.d.ts.map