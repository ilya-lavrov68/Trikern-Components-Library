"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatePicker = DatePicker;
exports.DateRangePicker = DateRangePicker;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const date_fns_1 = require("date-fns");
const locale_1 = require("date-fns/locale");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
const button_1 = require("./button.js");
const calendar_1 = require("./calendar.js");
const popover_1 = require("./popover.js");
function DatePicker({ value, onChange, placeholder = "Выберите дату", className, disabled, fromDate, toDate, }) {
    const [open, setOpen] = React.useState(false);
    return ((0, jsx_runtime_1.jsxs)(popover_1.Popover, { open: open, onOpenChange: setOpen, children: [(0, jsx_runtime_1.jsx)(popover_1.PopoverTrigger, { asChild: true, children: (0, jsx_runtime_1.jsxs)(button_1.Button, { variant: "outline", disabled: disabled, className: (0, utils_1.cn)("w-full justify-start gap-2 font-normal", !value && "text-muted-foreground", className), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.CalendarDays, { className: "size-4 shrink-0", "aria-hidden": true }), value ? (0, date_fns_1.format)(value, "d MMM yyyy", { locale: locale_1.ru }) : placeholder] }) }), (0, jsx_runtime_1.jsx)(popover_1.PopoverContent, { className: "w-auto p-0", align: "start", children: (0, jsx_runtime_1.jsx)(calendar_1.Calendar, { mode: "single", selected: value, defaultMonth: value, onSelect: (date) => {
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
        ? `${(0, date_fns_1.format)(value.from, "d MMM", { locale: locale_1.ru })} — ${(0, date_fns_1.format)(value.to, "d MMM yyyy", { locale: locale_1.ru })}`
        : value?.from
            ? (0, date_fns_1.format)(value.from, "d MMM yyyy", { locale: locale_1.ru })
            : placeholder;
    return ((0, jsx_runtime_1.jsxs)(popover_1.Popover, { open: open, onOpenChange: setOpen, children: [(0, jsx_runtime_1.jsx)(popover_1.PopoverTrigger, { asChild: true, children: (0, jsx_runtime_1.jsxs)(button_1.Button, { variant: "outline", disabled: disabled, className: (0, utils_1.cn)("w-full justify-start gap-2 font-normal", !value?.from && "text-muted-foreground", className), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.CalendarDays, { className: "size-4 shrink-0", "aria-hidden": true }), label] }) }), (0, jsx_runtime_1.jsx)(popover_1.PopoverContent, { className: "w-auto p-0", align: "start", children: (0, jsx_runtime_1.jsx)(calendar_1.Calendar, { mode: "range", selected: value?.from ? value : undefined, defaultMonth: value?.from, onSelect: onChange, numberOfMonths: 2, autoFocus: true }) })] }));
}
//# sourceMappingURL=date-picker.js.map