"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Command = Command;
exports.CommandDialog = CommandDialog;
exports.CommandEmpty = CommandEmpty;
exports.CommandGroup = CommandGroup;
exports.CommandInput = CommandInput;
exports.CommandItem = CommandItem;
exports.CommandList = CommandList;
exports.CommandSeparator = CommandSeparator;
exports.CommandShortcut = CommandShortcut;
const jsx_runtime_1 = require("react/jsx-runtime");
const cmdk_1 = require("cmdk");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
const dialog_1 = require("./dialog.js");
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
function Command({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(cmdk_1.Command, { "data-slot": "command", className: (0, utils_1.cn)("flex size-full flex-col overflow-hidden rounded-[var(--radius-panel)] bg-[var(--surface-container)] text-popover-foreground font-ui", className), ...props }));
}
function CommandDialog({ title = "Команды", description = "Поиск по командам и разделам", children, ...props }) {
    return ((0, jsx_runtime_1.jsx)(dialog_1.Dialog, { ...props, children: (0, jsx_runtime_1.jsxs)(dialog_1.DialogContent, { className: "overflow-hidden p-0", children: [(0, jsx_runtime_1.jsxs)(dialog_1.DialogHeader, { className: "sr-only", children: [(0, jsx_runtime_1.jsx)(dialog_1.DialogTitle, { children: title }), (0, jsx_runtime_1.jsx)(dialog_1.DialogDescription, { children: description })] }), (0, jsx_runtime_1.jsx)(Command, { className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-micro [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", children: children })] }) }));
}
function CommandInput({ className, ...props }) {
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "command-input-wrapper", className: "flex h-10 items-center gap-2 border-b px-3", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Search, { className: "size-4 shrink-0 text-muted-foreground", "aria-hidden": true }), (0, jsx_runtime_1.jsx)(cmdk_1.Command.Input, { "data-slot": "command-input", className: (0, utils_1.cn)("flex h-10 w-full bg-transparent py-3 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className), ...props })] }));
}
function CommandList({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(cmdk_1.Command.List, { "data-slot": "command-list", className: (0, utils_1.cn)("max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto scrollbar-thin", className), ...props }));
}
function CommandEmpty({ ...props }) {
    return ((0, jsx_runtime_1.jsx)(cmdk_1.Command.Empty, { "data-slot": "command-empty", className: "py-8 text-center text-base text-muted-foreground", ...props }));
}
function CommandGroup({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(cmdk_1.Command.Group, { "data-slot": "command-group", className: (0, utils_1.cn)("overflow-hidden p-1 text-foreground", className), ...props }));
}
function CommandSeparator({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)(cmdk_1.Command.Separator, { "data-slot": "command-separator", className: (0, utils_1.cn)("my-1 h-px bg-border", className), ...props });
}
function CommandItem({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(cmdk_1.Command.Item, { "data-slot": "command-item", className: (0, utils_1.cn)("relative flex cursor-pointer items-center gap-2 rounded-[var(--radius-control)] px-2 py-1 text-base leading-5 outline-none select-none", 
        // В палитре команд курсор прыгает по списку стрелками — подсветка
        // обязана быть мгновенной, иначе непонятно, что выбрано сейчас.
        "transition-colors duration-[var(--motion-instant)] ease-[var(--ease-brand)]", "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground", "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50", "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0", className), ...props }));
}
function CommandShortcut({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("span", { "data-slot": "command-shortcut", className: (0, utils_1.cn)("ml-auto font-mono text-micro tabular-nums text-muted-foreground", className), ...props });
}