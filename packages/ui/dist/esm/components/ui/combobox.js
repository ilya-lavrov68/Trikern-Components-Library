"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Button } from "./button.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, } from "./command.js";
function Combobox({ options, value, onChange, placeholder = "Выберите…", emptyText = "Ничего не найдено", searchPlaceholder = "Поиск…", className, disabled, }) {
    const [open, setOpen] = React.useState(false);
    const selected = options.find((o) => o.value === value);
    return (_jsxs(Popover, { open: open, onOpenChange: setOpen, children: [_jsx(PopoverTrigger, { asChild: true, children: _jsxs(Button, { variant: "outline", role: "combobox", "aria-expanded": open, "aria-label": placeholder, disabled: disabled, className: cn("w-full justify-between font-normal", !selected && "text-muted-foreground", className), children: [selected ? selected.label : placeholder, _jsx(ChevronsUpDown, { className: "size-4 shrink-0 opacity-50", "aria-hidden": true })] }) }), _jsx(PopoverContent, { className: "w-[var(--radix-popover-trigger-width)] p-0", align: "start", children: _jsxs(Command, { children: [_jsx(CommandInput, { placeholder: searchPlaceholder }), _jsxs(CommandList, { children: [_jsx(CommandEmpty, { children: emptyText }), _jsx(CommandGroup, { children: options.map((option) => (_jsxs(CommandItem, { value: option.label, disabled: option.disabled, onSelect: () => {
                                            onChange?.(option.value);
                                            setOpen(false);
                                        }, children: [_jsx(Check, { className: cn("size-4", value === option.value ? "opacity-100" : "opacity-0"), "aria-hidden": true }), option.label] }, option.value))) })] })] }) })] }));
}
export { Combobox };
//# sourceMappingURL=combobox.js.map