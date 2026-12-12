"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ButtonGroup = ButtonGroup;
exports.ButtonGroupSeparator = ButtonGroupSeparator;
const jsx_runtime_1 = require("react/jsx-runtime");
const class_variance_authority_1 = require("class-variance-authority");
const utils_1 = require("../../lib/utils.js");
/**
 * ButtonGroup — несколько кнопок как один блок.
 *
 *   <ButtonGroup>
 *     <Button variant="outline">День</Button>
 *     <Button variant="outline">Неделя</Button>
 *     <Button variant="outline">Месяц</Button>
 *   </ButtonGroup>
 *
 * Склеивает радиусы у соседей и делит границу, чтобы не было двойных
 * линий. Два применения: переключатель режимов (лучше ToggleGroup — он
 * помнит выбранное) и связанные действия («Сохранить» + «Сохранить и
 * закрыть»).
 *
 * Не подходит для главного и второстепенного действия рядом: между ними
 * нужен визуальный разрыв, иначе пользователь нажмёт не то.
 */
const buttonGroupVariants = (0, class_variance_authority_1.cva)("inline-flex items-center", {
    variants: {
        orientation: {
            horizontal: "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px",
            vertical: "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>*:not(:first-child)]:-mt-px",
        },
    },
    defaultVariants: { orientation: "horizontal" },
});
function ButtonGroup({ className, orientation, ...props }) {
    return ((0, jsx_runtime_1.jsx)("div", { "data-slot": "button-group", role: "group", className: (0, utils_1.cn)(buttonGroupVariants({ orientation }), className), ...props }));
}
/** ButtonGroupSeparator — вертикальная черта между группами действий. */
function ButtonGroupSeparator({ className, ...props }) {
    return (0, jsx_runtime_1.jsx)("div", { "data-slot": "button-group-separator", role: "separator", className: (0, utils_1.cn)("mx-1 h-5 w-px bg-border", className), ...props });
}
//# sourceMappingURL=button-group.js.map