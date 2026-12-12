"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NativeSelect = NativeSelect;
const jsx_runtime_1 = require("react/jsx-runtime");
const lucide_react_1 = require("lucide-react");
const utils_1 = require("../../lib/utils.js");
/**
 * NativeSelect — системный <select> в стилях библиотеки.
 *
 *   <NativeSelect defaultValue="ru">
 *     <option value="ru">Русский</option>
 *     <option value="en">English</option>
 *   </NativeSelect>
 *
 * Зачем, если есть Select: нативный select на мобильном открывает системный
 * барабан — привычный жест, крупные зоны нажатия, работает без Radix и без
 * JS. Для выбора из 3–10 вариантов это часто лучше кастомного списка.
 * Select берите, когда нужны иконки, группы, поиск или мультивыбор.
 */
function NativeSelect({ className, children, ...props }) {
    return ((0, jsx_runtime_1.jsxs)("div", { "data-slot": "native-select-wrapper", className: "relative", children: [(0, jsx_runtime_1.jsx)("select", { "data-slot": "native-select", className: (0, utils_1.cn)("h-9 w-full appearance-none rounded-[var(--radius-input)] border border-input bg-transparent px-3 pr-8 text-sm shadow-sm", "transition-[color,box-shadow] outline-none", "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50", "disabled:cursor-not-allowed disabled:opacity-50", "aria-invalid:border-destructive aria-invalid:ring-destructive/20", "dark:bg-input/30", className), ...props, children: children }), (0, jsx_runtime_1.jsx)(lucide_react_1.ChevronDown, { className: "pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground", "aria-hidden": true })] }));
}
//# sourceMappingURL=native-select.js.map