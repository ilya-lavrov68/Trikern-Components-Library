"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from "react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import { cn } from "../../lib/utils.js";
import { Button } from "./button.js";
import { Calendar } from "./calendar.js";
import { Popover, PopoverContent, PopoverTrigger } from "./popover.js";
function DatePicker({ value, onChange, placeholder = "Выберите дату", className, disabled, fromDate, toDate, }) {
    const [open, setOpen] = React.useState(false);
    return (_jsxs(Popover, { open: open, onOpenChange: setOpen, children: [_jsx(PopoverTrigger, { asChild: true, children: _jsxs(Button, { variant: "outline", disabled: disabled, className: cn("w-full justify-start gap-2 font-normal", !value && "text-muted-foreground", className), children: [_jsx(CalendarDays, { className: "size-4 shrink-0", "aria-hidden": true }), value ? format(value, "d MMM yyyy", { locale: ru }) : placeholder] }) }), _jsx(PopoverContent, { className: "w-auto p-0", align: "start", children: _jsx(Calendar, { mode: "single", selected: value, defaultMonth: value, onSelect: (date) => {
                        onChange?.(date);
                        setOpen(false);
                    }, disabled: [
                        ...(fromDate ? [{ before: fromDate }] : []),
                        ...(toDate ? [{ after: toDate }] : []),
                    ], autoFocus: true }) })] }));
}
function DateRangePicker({ value, onChange, placeholder = "Выберите период", className, disabled, }) {
    const [open, setOpen] = React.useState(false);
    const label = value?.from && value?.to
        ? `${format(value.from, "d MMM", { locale: ru })} — ${format(value.to, "d MMM yyyy", { locale: ru })}`
        : value?.from
            ? format(value.from, "d MMM yyyy", { locale: ru })
            : placeholder;
    return (_jsxs(Popover, { open: open, onOpenChange: setOpen, children: [_jsx(PopoverTrigger, { asChild: true, children: _jsxs(Button, { variant: "outline", disabled: disabled, className: cn("w-full justify-start gap-2 font-normal", !value?.from && "text-muted-foreground", className), children: [_jsx(CalendarDays, { className: "size-4 shrink-0", "aria-hidden": true }), label] }) }), _jsx(PopoverContent, { className: "w-auto p-0", align: "start", children: _jsx(Calendar, { mode: "range", selected: value?.from ? value : undefined, defaultMonth: value?.from, onSelect: onChange, numberOfMonths: 2, autoFocus: true }) })] }));
}
export { DatePicker, DateRangePicker };
//# sourceMappingURL=date-picker.js.map