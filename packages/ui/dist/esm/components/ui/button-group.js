import { jsx as _jsx } from "react/jsx-runtime";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils.js";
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
const buttonGroupVariants = cva("inline-flex items-center", {
    variants: {
        orientation: {
            horizontal: "[&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:not(:first-child)]:-ml-px",
            vertical: "flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>*:not(:first-child)]:-mt-px",
        },
    },
    defaultVariants: { orientation: "horizontal" },
});
function ButtonGroup({ className, orientation, ...props }) {
    return (_jsx("div", { "data-slot": "button-group", role: "group", className: cn(buttonGroupVariants({ orientation }), className), ...props }));
}
/** ButtonGroupSeparator — вертикальная черта между группами действий. */
function ButtonGroupSeparator({ className, ...props }) {
    return _jsx("div", { "data-slot": "button-group-separator", role: "separator", className: cn("mx-1 h-5 w-px bg-border", className), ...props });
}
export { ButtonGroup, ButtonGroupSeparator };
//# sourceMappingURL=button-group.js.map