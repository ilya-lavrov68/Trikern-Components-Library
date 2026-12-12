"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Combobox = Combobox;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
const button_1 = require("./button.js");
const popover_1 = require("./popover.js");
const command_1 = require("./command.js");
function Combobox({ options, value, onChange, placeholder = "Выберите…", emptyText = "Ничего не найдено", searchPlaceholder = "Поиск…", className, disabled, }) {
    const [open, setOpen] = React.useState(false);
    const selected = options.find((o) => o.value === value);
    return ((0, jsx_runtime_1.jsxs)(popover_1.Popover, { open: open, onOpenChange: setOpen, children: [(0, jsx_runtime_1.jsx)(popover_1.PopoverTrigger, { asChild: true, children: (0, jsx_runtime_1.jsxs)(button_1.Button, { variant: "outline", role: "combobox", "aria-expanded": open, "aria-label": placeholder, disabled: disabled, className: (0, utils_1.cn)("w-full justify-between font-normal", !selected && "text-muted-foreground", className), children: [selected ? selected.label : placeholder, (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronsUpDown, { className: "size-4 shrink-0 opacity-50", "aria-hidden": true })] }) }), (0, jsx_runtime_1.jsx)(popover_1.PopoverContent, { className: "w-[var(--radix-popover-trigger-width)] p-0", align: "start", children: (0, jsx_runtime_1.jsxs)(command_1.Command, { children: [(0, jsx_runtime_1.jsx)(command_1.CommandInput, { placeholder: searchPlaceholder }), (0, jsx_runtime_1.jsxs)(command_1.CommandList, { children: [(0, jsx_runtime_1.jsx)(command_1.CommandEmpty, { children: emptyText }), (0, jsx_runtime_1.jsx)(command_1.CommandGroup, { children: options.map((option) => ((0, jsx_runtime_1.jsxs)(command_1.CommandItem, { value: option.label, disabled: option.disabled, onSelect: () => {
                                            onChange?.(option.value);
                                            setOpen(false);
                                        }, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Check, { className: (0, utils_1.cn)("size-4", value === option.value ? "opacity-100" : "opacity-0"), "aria-hidden": true }), option.label] }, option.value))) })] })] }) })] }));
}
//# sourceMappingURL=combobox.js.map