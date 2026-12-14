"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SelectValue = exports.SelectGroup = exports.Select = void 0;
exports.SelectContent = SelectContent;
exports.SelectItem = SelectItem;
exports.SelectLabel = SelectLabel;
exports.SelectSeparator = SelectSeparator;
exports.SelectTrigger = SelectTrigger;
const jsx_runtime_1 = require("react/jsx-runtime");
const SelectPrimitive = require("@radix-ui/react-select");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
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
 *
 * Триггер и пункт — контролы одного размера с Input: 40px и 28px.
 * Это не косметика: триггер Select стоит рядом с Input в одной форме, и
 * разница в 4px читается как небрежность, хотя по отдельности всё ровно.
 */
const Select = SelectPrimitive.Root;
exports.Select = Select;
const SelectGroup = SelectPrimitive.Group;
exports.SelectGroup = SelectGroup;
const SelectValue = SelectPrimitive.Value;
exports.SelectValue = SelectValue;
function SelectTrigger({ className, children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(SelectPrimitive.Trigger, { "data-slot": "select-trigger", className: (0, utils_1.cn)("flex h-10 w-full items-center justify-between gap-2 px-3", "rounded-[var(--radius-input)] border border-input bg-card", 
        // hover: рамка темнеет к тексту — триггер должен отвечать на курсор,
        // иначе выглядит как статичная плашка с текстом.
        "hover:border-[color-mix(in_oklab,var(--input)_78%,var(--foreground))] hover:bg-card", "text-base whitespace-nowrap outline-none", "data-[placeholder]:text-muted-foreground", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/45", "disabled:cursor-not-allowed disabled:opacity-50", "aria-invalid:border-destructive aria-invalid:ring-destructive/25", "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "transition-[color,border-color] duration-[var(--motion-fast)] ease-[var(--ease-brand)]", 
        // Шеврон поворачивается на открытии — единственное движение в триггере
        "[&>svg:last-child]:transition-transform [&>svg:last-child]:duration-[var(--motion-base)] [&>svg:last-child]:ease-[var(--ease-brand)]", "data-[state=open]:[&>svg:last-child]:rotate-180", className), ...props, children: [children, (0, jsx_runtime_1.jsx)(SelectPrimitive.Icon, { asChild: true, children: (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronDown, { className: "size-4 opacity-60" }) })] }));
}
function SelectContent({ className, children, position = "popper", ...props }) {
    return ((0, jsx_runtime_1.jsx)(SelectPrimitive.Portal, { children: (0, jsx_runtime_1.jsxs)(SelectPrimitive.Content, { "data-slot": "select-content", position: position, className: (0, utils_1.cn)("relative z-50 max-h-[var(--radix-select-content-available-height)] w-fit max-w-[min(22rem,var(--radix-select-content-available-width))] overflow-y-auto overflow-x-hidden scrollbar-thin", 
            // Radix пишет minWidth инлайном = ширине триггера. Для формы на
            // 448px четыре коротких варианта превращались в полосы пустоты.
            "[&]:!min-w-[8rem]", "font-ui", "rounded-[var(--radius-panel)] border border-border bg-[var(--surface-container)] p-1 text-foreground", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=top]:-translate-y-1", 
            // Вход и выход одной парой: 140 мс, origin у триггера
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-[0.98]", "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98]", "data-[state=open]:duration-[var(--motion-fast)] data-[state=closed]:duration-[var(--motion-instant)]", "data-[state=open]:ease-[var(--ease-brand)] data-[state=closed]:ease-[var(--ease-brand-in-out)]", "motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none", className), ...props, children: [(0, jsx_runtime_1.jsx)(SelectPrimitive.ScrollUpButton, { className: "flex h-6 cursor-default items-center justify-center text-muted-foreground", children: (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronUp, { className: "size-4" }) }), (0, jsx_runtime_1.jsx)(SelectPrimitive.Viewport
                // Ширина меню не обязана равняться триггеру: для четырёх коротких
                // вариантов меню на 448px — это полосы пустоты, которые глаз читает
                // как ошибку вёрстки. Триггер задаёт левую границу и минимальную
                // ширину, дальше меню растёт по содержимому.
                //
                // !w-auto нужен потому, что Radix ставит minWidth = ширине триггера
                // инлайновым стилем на обёртку; класс поверх инлайна не работает.
                , { 
                    // Ширина меню не обязана равняться триггеру: для четырёх коротких
                    // вариантов меню на 448px — это полосы пустоты, которые глаз читает
                    // как ошибку вёрстки. Триггер задаёт левую границу и минимальную
                    // ширину, дальше меню растёт по содержимому.
                    //
                    // !w-auto нужен потому, что Radix ставит minWidth = ширине триггера
                    // инлайновым стилем на обёртку; класс поверх инлайна не работает.
                    className: "p-1", children: children }), (0, jsx_runtime_1.jsx)(SelectPrimitive.ScrollDownButton, { className: "flex h-6 cursor-default items-center justify-center text-muted-foreground", children: (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronDown, { className: "size-4" }) })] }) }));
}
function SelectLabel({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SelectPrimitive.Label, { "data-slot": "select-label", className: (0, utils_1.cn)("px-2 py-1.5 text-micro font-bold text-muted-foreground uppercase", className), ...props }));
}
function SelectItem({ className, children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)(SelectPrimitive.Item, { "data-slot": "select-item", className: (0, utils_1.cn)(
        // py-1 + leading-5 = 28px, как пункт меню. py-2 давал 40px —
        // пункт был выше самого триггера, что уж совсем нелогично.
        "relative flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-control)] py-1 pr-8 pl-2", "text-base leading-5 outline-none select-none", "transition-colors duration-[var(--motion-instant)]", "focus:bg-accent focus:text-accent-foreground data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50", "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className), ...props, children: [(0, jsx_runtime_1.jsx)("span", { className: "absolute right-2 flex size-4 items-center justify-center", children: (0, jsx_runtime_1.jsx)(SelectPrimitive.ItemIndicator, { children: (0, jsx_runtime_1.jsx)(lucide_react_1.Check, { className: "size-4" }) }) }), (0, jsx_runtime_1.jsx)(SelectPrimitive.ItemText, { children: children })] }));
}
function SelectSeparator({ className, ...props }) {
    return ((0, jsx_runtime_1.jsx)(SelectPrimitive.Separator, { "data-slot": "select-separator", className: (0, utils_1.cn)("-mx-1 my-1 h-px bg-border", className), ...props }));
}