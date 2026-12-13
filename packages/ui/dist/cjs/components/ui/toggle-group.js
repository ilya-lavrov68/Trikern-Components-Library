"use strict";
"use client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToggleGroup = void 0;
exports.ToggleGroupItem = ToggleGroupItem;
const jsx_runtime_1 = require("react/jsx-runtime");
const React = require("react");
const ToggleGroupPrimitive = require("@radix-ui/react-toggle-group");
const utils_1 = require("../../lib/utils.js");
const toggle_1 = require("./toggle.js");
/**
 * ToggleGroup — ряд переключателей, где выбран ровно один (или несколько).
 *
 *   <ToggleGroup type="single" value={view} onValueChange={setView}>
 *     <ToggleGroupItem value="grid" aria-label="Сетка"><LayoutGrid /></ToggleGroupItem>
 *     <ToggleGroupItem value="list" aria-label="Список"><List /></ToggleGroupItem>
 *   </ToggleGroup>
 *
 * type="single" — режим с одним выбором; нажмите на выбранный ещё раз,
 * чтобы снять. type="multiple" — несколько одновременно (форматирование).
 *
 * Отличие от ButtonGroup: ButtonGroup просто склеивает кнопки, не храня
 * выбора. Если состояние режима надо хранить — ToggleGroup. Если это
 * переходы между страницами, берите Tabs.
 *
 * Навигация стрелками работает из коробки: Tab попадает в группу один раз,
 * дальше стрелки двигают выбор.
 */
const ToggleGroup = React.forwardRef(({ className, orientation = "horizontal", ...props }, ref) => ((0, jsx_runtime_1.jsx)(ToggleGroupPrimitive.Root, { ref: ref, "data-slot": "toggle-group", orientation: orientation, className: (0, utils_1.cn)("flex items-center gap-1", orientation === "vertical" && "flex-col", className), ...props })));
exports.ToggleGroup = ToggleGroup;
ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;
function ToggleGroupItem({ className, variant, size, ...props }) {
    return ((0, jsx_runtime_1.jsx)(ToggleGroupPrimitive.Item, { "data-slot": "toggle-group-item", 
        // Движение наследуется от toggleVariants: те же duration-[var(--motion-fast)]
        // и easing — группа не должна «плыть» иначе, чем отдельный Toggle.
        className: (0, utils_1.cn)((0, toggle_1.toggleVariants)({ variant, size }), "min-w-0 shrink-0 px-2.5", className), ...props }));
}