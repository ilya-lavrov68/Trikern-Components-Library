"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ru = void 0;
exports.Calendar = Calendar;
const jsx_runtime_1 = require("react/jsx-runtime");
const lucide_react_1 = require("lucide-react");
const react_day_picker_1 = require("react-day-picker");
const locale_1 = require("react-day-picker/locale");
Object.defineProperty(exports, "ru", { enumerable: true, get: function () { return locale_1.ru; } });
const utils_1 = require("../../lib/utils.js");
const button_1 = require("./button.js");
/**
 * Calendar — календарь на react-day-picker.
 *
 *   <Calendar mode="single" selected={date} onSelect={setDate} locale={ru} />
 *   <Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} />
 *
 * Режимы: single (дата), multiple (несколько), range (интервал —
 * бронирование, отчёты). Навигация с клавиатуры: стрелки, PageUp/Down по
 * месяцам, Home/End по краям недели — её делает react-day-picker.
 *
 * Локаль 'ru' подключается из react-day-picker/locale — иначе месяцы и дни
 * будут английскими. Первый день недели в локали уже задан (понедельник).
 *
 * Праздники, выходные и недоступные даты — через modifiers + disabled,
 * а не через CSS: скринридер должен знать, что дата недоступна.
 */
function Calendar({ className, classNames, showOutsideDays = true, ...props }) {
    const defaultClassNames = (0, react_day_picker_1.getDefaultClassNames)();
    return ((0, jsx_runtime_1.jsx)(react_day_picker_1.DayPicker, { showOutsideDays: showOutsideDays, className: (0, utils_1.cn)("p-3", className), classNames: {
            root: (0, utils_1.cn)("w-fit", defaultClassNames.root),
            months: (0, utils_1.cn)("relative flex flex-col gap-4 sm:flex-row", defaultClassNames.months),
            month: (0, utils_1.cn)("flex w-full flex-col gap-4", defaultClassNames.month),
            nav: (0, utils_1.cn)("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
            button_previous: (0, utils_1.cn)((0, button_1.buttonVariants)({ variant: "ghost" }), "size-7 p-0 select-none aria-disabled:opacity-50", defaultClassNames.button_previous),
            button_next: (0, utils_1.cn)((0, button_1.buttonVariants)({ variant: "ghost" }), "size-7 p-0 select-none aria-disabled:opacity-50", defaultClassNames.button_next),
            month_caption: (0, utils_1.cn)("flex h-7 w-full items-center justify-center", defaultClassNames.month_caption),
            caption_label: (0, utils_1.cn)("text-sm font-medium select-none", defaultClassNames.caption_label),
            table: "w-full border-collapse",
            weekdays: (0, utils_1.cn)("flex", defaultClassNames.weekdays),
            weekday: (0, utils_1.cn)("flex-1 rounded-[var(--radius-item)] text-[0.8rem] font-normal text-muted-foreground select-none", defaultClassNames.weekday),
            week: (0, utils_1.cn)("mt-1 flex w-full", defaultClassNames.week),
            day: (0, utils_1.cn)("group/day relative aspect-square h-full w-full p-0 text-center select-none", "[&:first-child[data-selected=true]_button]:rounded-l-[var(--radius-item)]", "[&:last-child[data-selected=true]_button]:rounded-r-[var(--radius-item)]", defaultClassNames.day),
            range_start: (0, utils_1.cn)("rounded-l-[var(--radius-item)] bg-accent", defaultClassNames.range_start),
            range_middle: (0, utils_1.cn)("rounded-none", defaultClassNames.range_middle),
            range_end: (0, utils_1.cn)("rounded-r-[var(--radius-item)] bg-accent", defaultClassNames.range_end),
            today: (0, utils_1.cn)("rounded-[var(--radius-item)] bg-accent text-accent-foreground data-[selected=true]:rounded-none", defaultClassNames.today),
            outside: (0, utils_1.cn)("text-muted-foreground aria-selected:text-muted-foreground", defaultClassNames.outside),
            disabled: (0, utils_1.cn)("text-muted-foreground opacity-50", defaultClassNames.disabled),
            hidden: (0, utils_1.cn)("invisible", defaultClassNames.hidden),
            ...classNames,
        }, components: {
            Chevron: ({ orientation, className: chevronClassName, ...chevronProps }) => {
                if (orientation === "left")
                    return (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronLeft, { className: (0, utils_1.cn)("size-4", chevronClassName), ...chevronProps });
                if (orientation === "right")
                    return (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronRight, { className: (0, utils_1.cn)("size-4", chevronClassName), ...chevronProps });
                return (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronDown, { className: (0, utils_1.cn)("size-4", chevronClassName), ...chevronProps });
            },
            DayButton: ({ className: dayClassName, day, modifiers, ...dayProps }) => ((0, jsx_runtime_1.jsx)("button", { ...dayProps, className: (0, utils_1.cn)(
                // Движение дня приходит из buttonVariants: ячейка календаря —
                // это кнопка, отдельной шкалы для сетки не заводим.
                (0, button_1.buttonVariants)({ variant: "ghost" }), "size-9 p-0 font-normal", modifiers.selected && "bg-primary text-primary-foreground hover:bg-primary", modifiers.today && !modifiers.selected && "bg-accent", dayClassName) })),
        }, ...props }));
}